/**
 * ============================================================
 *  كود Google Apps Script — لربط الموقع بجوجل شيت
 * ============================================================
 *
 *  الخطوات بالترتيب:
 *
 *  1) افتحي https://sheets.google.com واعملي ملف جديد
 *     وسمّيه مثلاً: "عملاء أكاديمية سارة"
 *
 *  2) من القائمة فوق اختاري:  Extensions  ←  Apps Script
 *
 *  3) امسحي أي كود موجود، والصقي الكود ده كله
 *
 *  4) اضغطي Deploy  ←  New deployment
 *       • اضغطي على علامة الترس ⚙️ واختاري: Web app
 *       • Description: أي اسم
 *       • Execute as:        Me
 *       • Who has access:    Anyone      ← مهم جداً
 *       • اضغطي Deploy
 *
 *  5) هيطلب منك تسجيل دخول وموافقة → وافقي
 *     (لو ظهرت شاشة تحذير: اضغطي Advanced ← Go to ... (unsafe))
 *
 *  6) هينزلك رابط شكله كده:
 *     https://script.google.com/macros/s/AKfy..../exec
 *
 *  7) انسخي الرابط ده وابعتيهولي
 *     (أو حطيه بنفسك في: src/config/integrations.ts)
 *
 * ============================================================
 */

var SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    var sheet = getSheet_();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),                    // وقت الاستلام
      data.name || '',               // الاسم
      "'" + (data.phone || ''),      // الرقم (كنص عشان الصفر ميضيعش)
      data.source || '',             // المصدر
      data.gift || '',               // الهدية المطلوبة
      data.status || 'جديد',         // الحالة
      data.createdAtLocal || ''      // تاريخ التسجيل
    ]);

    return json_({ result: 'success' });
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  }
}

function doGet() {
  return json_({ status: 'الاتصال شغال ✅' });
}

/** بيجيب الشيت أو بينشئه بالعناوين لو مش موجود */
function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'وقت الاستلام',
      'الاسم',
      'الرقم',
      'المصدر',
      'الهدية',
      'الحالة',
      'تاريخ التسجيل'
    ]);
    // تنسيق صف العناوين
    var header = sheet.getRange(1, 1, 1, 7);
    header.setFontWeight('bold');
    header.setBackground('#0a0a0a');
    header.setFontColor('#cbba2b');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(2, 160);
    sheet.setColumnWidth(3, 140);
  }

  return sheet;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
