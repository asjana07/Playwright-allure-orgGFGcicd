const XLSX = require('xlsx');

const EXCEL_FILE_PATH = 'NewTestData.xlsx';
const SHEET_NAME = 'TestData';

function getCellValue(row, col) {
  const workbook = XLSX.readFile(EXCEL_FILE_PATH);
  const worksheet = workbook.Sheets[SHEET_NAME];

  const colLetter = XLSX.utils.encode_col(col - 1);
  const cellAddress = colLetter + row;

  const cell = worksheet[cellAddress];
  return cell ? cell.v : undefined;
}

module.exports = { getCellValue };
