const Exceljs=require('exceljs');
const {test,expect}=require('@playwright/test');
async function writeExcelData(searchText,replaceText,change, filePath) 
{
   
const workBook=new Exceljs.Workbook();
await workBook.xlsx.readFile(filePath);
const sheet=workBook.getWorksheet("Sheet1");
const output=await readExcel(sheet, searchText)

const replacee=sheet.getCell(output.row,output.column+change.colChange);
replacee.value=replaceText
await workBook.xlsx.writeFile(filePath);

}


async function readExcel(sheet, searchText)
{
    let output={row:-1,column:-1};
    sheet.eachRow((row,rowNumber)=>
{
    row.eachCell((cell,colNumber)=>
    {
        if(cell.value== searchText)
        {
            output.row=rowNumber
            output.column=colNumber
            console.log("rownumber "+ output.row)
             console.log("column "+ output.column)            
        }
    })
})
return output;
}

//writeExcelData("Iphone",350,{rowChange:0,colChange:2},"C:/Users/Ishaq Saba/OneDrive/Documents/testdata.xlsx");
test("upload download excel doc", async ({page})=>
{
    const updatedValue='350';
    const testSearch="Mango";
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise=page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    await downloadPromise;
    writeExcelData("Mango",350,{rowChange:0,colChange:2}, "C:/Users/Ishaq Saba/Downloads/download.xlsx");
    await page.getByRole('button',{name:'Choose File'}).click();
    await page.getByRole('button',{name:'Choose File'}).setInputFiles("C:/Users/Ishaq Saba/Downloads/download.xlsx")
    const textLocator=page.getByText(testSearch);
    const desireRow=await page.getByRole('row').filter({has:textLocator});
    await expect(desireRow.locator("#cell-4-undefined")).toContainText(updatedValue);
})