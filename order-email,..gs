// Emails each Panda Clothing order to the shop.
const SHOP_EMAIL = 'dawadiprakash03@gmail.com';

function doPost(e) {
  const text = String((e && e.postData && e.postData.contents) || '').slice(0, 5000);
  if (!text.startsWith('ORDER SLIP')) return ContentService.createTextOutput('ignored');
  MailApp.sendEmail(SHOP_EMAIL, 'New Panda Clothing order', text);
  return ContentService.createTextOutput('ok');
}
