import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { query } from '@/lib/neon';
import { isLanguageControllerEmail } from '@/lib/i18n/permissions';
import { TRANSLATION_ENTRIES } from '@/lib/i18n/translations';

const secret = process.env.NEXTAUTH_SECRET || 'adviks-softech-secret-encryption-key-32-chars-min';

async function ensureI18nTables() {
  await query(`
    CREATE TABLE IF NOT EXISTS site_i18n_settings (
      id VARCHAR(50) PRIMARY KEY,
      multi_lang_enabled BOOLEAN NOT NULL DEFAULT true,
      default_language VARCHAR(10) NOT NULL DEFAULT 'en',
      show_public_switcher BOOLEAN NOT NULL DEFAULT true,
      updated_by VARCHAR(255),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS site_translations (
      entry_key TEXT PRIMARY KEY,
      file_path TEXT NOT NULL,
      section_label TEXT,
      en_text TEXT,
      hi_text TEXT,
      mr_text TEXT,
      updated_by VARCHAR(255),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await query(`
    INSERT INTO site_i18n_settings (id, multi_lang_enabled, default_language, show_public_switcher, updated_by)
    VALUES ('global', true, 'en', true, 'system')
    ON CONFLICT (id) DO NOTHING;
  `);
}

async function resolveAuthorizedController(request) {
  // 1. Check NextAuth session token
  try {
    const token = await getToken({ req: request, secret });
    if (token?.email && isLanguageControllerEmail(token.email)) {
      return token.email.toLowerCase().trim();
    }
  } catch (err) {
    console.warn('Token check warning in translations API:', err.message);
  }

  // 2. Check active local passkey employee cookie pair
  const empAuth = request.cookies.get('adviks_emp_auth')?.value === 'true';
  const empEmail = request.cookies.get('adviks_emp_email')?.value || '';
  if (empAuth && isLanguageControllerEmail(empEmail)) {
    return empEmail.toLowerCase().trim();
  }

  return null;
}

/**
 * GET /api/admin/translations
 * Publicly readable site language settings & custom DB overrides
 */
export async function GET() {
  try {
    await ensureI18nTables();

    const settingsRows = await query(
      'SELECT multi_lang_enabled, default_language, show_public_switcher, updated_by, updated_at FROM site_i18n_settings WHERE id = $1 LIMIT 1',
      ['global']
    );

    const translationRows = await query(
      'SELECT entry_key, file_path, section_label, en_text, hi_text, mr_text, updated_by, updated_at FROM site_translations ORDER BY file_path ASC, entry_key ASC'
    );

    const s = settingsRows?.[0];
    const settings = {
      multiLangEnabled: s ? Boolean(s.multi_lang_enabled) : true,
      defaultLanguage: s?.default_language || 'en',
      showPublicSwitcher: s ? Boolean(s.show_public_switcher) : true,
      updatedBy: s?.updated_by || 'system',
      updatedAt: s?.updated_at || null,
    };

    const overrides = {};
    for (const row of translationRows || []) {
      overrides[row.entry_key] = {
        filePath: row.file_path,
        section: row.section_label || '',
        en: row.en_text ?? undefined,
        hi: row.hi_text ?? undefined,
        mr: row.mr_text ?? undefined,
        updatedBy: row.updated_by || '',
        updatedAt: row.updated_at || null,
      };
    }

    return NextResponse.json({
      success: true,
      settings,
      overrides,
    });
  } catch (error) {
    console.warn('Translations GET fallback:', error.message);
    return NextResponse.json({
      success: true,
      settings: {
        multiLangEnabled: true,
        defaultLanguage: 'en',
        showPublicSwitcher: true,
        updatedBy: 'fallback',
        updatedAt: null,
      },
      overrides: {},
    });
  }
}

/**
 * PUT /api/admin/translations
 * Strictly restricted to Dhiraj, Vivek, and Kaustubh
 */
export async function PUT(request) {
  try {
    const controllerEmail = await resolveAuthorizedController(request);
    if (!controllerEmail) {
      return NextResponse.json(
        {
          success: false,
          error: 'Access Denied: Multi-language control is restricted exclusively to Dhiraj, Vivek, and Kaustubh.',
        },
        { status: 403 }
      );
    }

    await ensureI18nTables();
    const body = await request.json();

    // Update global switch/language settings
    if (body.settings) {
      const { multiLangEnabled, defaultLanguage, showPublicSwitcher } = body.settings;
      const safeLang = ['en', 'hi', 'mr'].includes(defaultLanguage) ? defaultLanguage : 'en';
      await query(
        `INSERT INTO site_i18n_settings (id, multi_lang_enabled, default_language, show_public_switcher, updated_by, updated_at)
         VALUES ('global', $1, $2, $3, $4, CURRENT_TIMESTAMP)
         ON CONFLICT (id) DO UPDATE SET
           multi_lang_enabled = COALESCE($1, site_i18n_settings.multi_lang_enabled),
           default_language = COALESCE($2, site_i18n_settings.default_language),
           show_public_switcher = COALESCE($3, site_i18n_settings.show_public_switcher),
           updated_by = $4,
           updated_at = CURRENT_TIMESTAMP`,
        [
          typeof multiLangEnabled === 'boolean' ? multiLangEnabled : true,
          safeLang,
          typeof showPublicSwitcher === 'boolean' ? showPublicSwitcher : true,
          controllerEmail,
        ]
      );
    }

    // Update one or more translation lines
    const entriesToSave = Array.isArray(body.entries)
      ? body.entries
      : body.entry
      ? [body.entry]
      : [];

    for (const item of entriesToSave) {
      if (!item?.entryKey || !TRANSLATION_ENTRIES[item.entryKey]) continue;
      const meta = TRANSLATION_ENTRIES[item.entryKey];

      await query(
        `INSERT INTO site_translations (entry_key, file_path, section_label, en_text, hi_text, mr_text, updated_by, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP)
         ON CONFLICT (entry_key) DO UPDATE SET
           en_text = $4,
           hi_text = $5,
           mr_text = $6,
           updated_by = $7,
           updated_at = CURRENT_TIMESTAMP`,
        [
          item.entryKey,
          meta.filePath,
          meta.section,
          item.en ?? meta.en,
          item.hi ?? meta.hi,
          item.mr ?? meta.mr,
          controllerEmail,
        ]
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Language settings & translations saved to Neon PostgreSQL.',
      updatedBy: controllerEmail,
    });
  } catch (error) {
    console.error('Failed to update translations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update translations: ' + error.message },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/translations?key=...
 * Resets a custom translation line back to default (restricted to Dhiraj, Vivek, Kaustubh)
 */
export async function DELETE(request) {
  try {
    const controllerEmail = await resolveAuthorizedController(request);
    if (!controllerEmail) {
      return NextResponse.json(
        {
          success: false,
          error: 'Access Denied: Multi-language control is restricted exclusively to Dhiraj, Vivek, and Kaustubh.',
        },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key');
    if (!key) {
      return NextResponse.json({ success: false, error: 'Translation key is required.' }, { status: 400 });
    }

    await ensureI18nTables();
    await query('DELETE FROM site_translations WHERE entry_key = $1', [key]);

    return NextResponse.json({
      success: true,
      message: `Reset "${key}" to default.`,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
