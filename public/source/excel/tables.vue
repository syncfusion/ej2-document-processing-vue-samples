<template>
  <div>
    <div class="control-section" style="height: calc(100vh - 250px)">
        <div class="tablediv" style="font-size:14px">
            <div class="rowdiv">
                <div class="celldiv">
                    <table width="100%">
                    <tbody>
                        <tr>
                            <td>
                                Create an Excel table with quarterly product sales, a totals row, and a built-in or custom cell style.
                                Microsoft Excel or an equivalent application is required to view the generated workbook.
                            </td>
                        </tr>
                        <tr>
                            <td align="left">
                                <br />
                                <input id="customStyle" type="checkbox" v-model="customStyle" />
                                <label for="customStyle" style="font-weight:normal">Apply Custom Style</label>
                            </td>
                        </tr>
                        <tr>
                            <td align="left">
                                <br />
                                <input type="submit" id="tablesbtn" class="e-btn" value="Create Document"
                                    style="width: 160px; text-transform:capitalize"/>
                                <span id="tables-error" role="alert" style="display:none;color:#a4262c;margin-left:12px"></span>
                            </td>
                        </tr>
                    </tbody>
    </table>
                </div>
            </div>
        </div>
    </div>

    <div id="action-description">
        <p>This sample creates a sales table in Excel with quarterly values, built-in or custom formatting, and column totals.</p>
    </div>

    <div id="description">
        <p>The worksheet data is converted to a native Excel table with filter support and a totals row. The built-in option uses Table Style Medium 9; the custom option applies the blue header and total row, gray first column, and alternating quarter-column shading using worksheet cell styles.</p>
        <p><strong>Key Features</strong></p>
        <ul>
            <li>Create a native table from a worksheet range.</li>
            <li>Show a totals row with sum calculations.</li>
            <li>Apply a built-in table style or custom cell formatting.</li>
        </ul>
        <p><strong>Documentation Link</strong></p>
        <ul>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/tables">Tables</a></li>
        </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { Button } from "@syncfusion/ej2-buttons";
import { Workbook, CellStyle } from '@syncfusion/ej2-xlsx';

function solidFill(rgb: string): CellStyle['fill'] {
    return { type: 'pattern', patternType: 'solid', fgColor: { rgb } };
}

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function downloadBytes(bytes: Uint8Array, fileName: string): void {
    const blob = new Blob([bytes.slice().buffer as ArrayBuffer], { type: XLSX_MIME });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}

const TABLE_PRODUCTS: { name: string; quarters: number[] }[] = [
    { name: 'Alfreds Futterkiste', quarters: [744.6, 162.56, 5079.6, 1249.2] },
    { name: 'Antonio Moreno Taqueria', quarters: [5079.6, 1249.2, 943.89, 349.6] },
    { name: 'Around the Horn', quarters: [1267.5, 1062.5, 744.6, 162.56] },
    { name: 'Bon app', quarters: [1418, 756, 1267.5, 1062.5] },
    { name: 'Eastern Connection', quarters: [4728, 4547.92, 1418, 756] },
    { name: 'Ernst Handel', quarters: [943.89, 349.6, 4728, 4547.92] }
];
const CURRENCY_NUMBER_FORMAT = '_($* #,##0.00_);_($* (#,##0.00);_($* " - "??_);_(@_)';

async function generateTables(customStyle: boolean): Promise<void> {
    const workbook = Workbook.create();
    const sheet = workbook.activeSheet;
    ['Products', 'Qtr1', 'Qtr2', 'Qtr3', 'Qtr4'].forEach((header: string, index: number): void => {
        sheet.cell(1, index + 1).value = header;
    });
    TABLE_PRODUCTS.forEach((product, row: number): void => {
        sheet.cell(row + 2, 1).value = product.name;
        product.quarters.forEach((quarter: number, column: number): void => {
            sheet.cell(row + 2, column + 2).number = quarter;
        });
    });

    // Convert the range to a native Excel table with a totals row.
    const table = sheet.tables.add('Table1', 'A1:E7');
    table.totalsRowEnabled = true;
    table.totalsRowShown = true;
    table.columns[0].totalsRowLabel = 'Total';
    for (let column = 1; column < table.columns.length; column++) {
        table.columns[column].totalsRowFunction = 'sum';
    }

    if (customStyle) {
        // Custom look built with regular cell styles.
        table.style = undefined;
        sheet.cell('A1').style = { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: solidFill('0070C0') };
        for (let row = 2; row <= 7; row++) {
            sheet.cell(row, 1).style = { font: { color: { rgb: '808080' } } };
            for (let column = 2; column <= 4; column += 2) {
                sheet.cell(row, column).style = { fill: solidFill('D9E1F2') };
            }
        }
        for (let column = 1; column <= 5; column++) {
            sheet.cell(8, column).style = { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: solidFill('0070C0') };
        }
    } else {
        // Built-in table style.
        table.style = {
            name: 'TableStyleMedium9',
            showFirstColumn: true,
            showLastColumn: false,
            showRowStripes: true,
            showColumnStripes: true
        };
    }

    for (let row = 2; row <= 8; row++) {
        for (let column = 2; column <= 5; column++) {
            sheet.cell(row, column).numberFormat = CURRENCY_NUMBER_FORMAT;
        }
    }
    sheet.setColumnWidth(1, 30);
    for (let column = 2; column <= 5; column++) {
        sheet.setColumnWidth(column, 14);
    }

    downloadBytes(await workbook.save(), 'Tables.xlsx');
}

export default defineComponent({
  name: "TablesXlsIO",
  setup() {
    const customStyle = ref(false);

    onMounted(() => {
      const btn = new Button();
      let isGenerating = false;
      btn.appendTo("#tablesbtn");
      (btn.element as HTMLElement).onclick = (): void => {
        if (isGenerating) {
          return;
        }
        isGenerating = true;
        btn.disabled = true;
        const errorMessage = document.getElementById("tables-error");
        if (errorMessage) {
          errorMessage.style.display = "none";
          errorMessage.textContent = "";
        }
        generateTables(customStyle.value).catch((error: unknown): void => {
          if (errorMessage) {
            errorMessage.textContent = error instanceof Error ? error.message : "Unable to generate the Excel workbook.";
            errorMessage.style.display = "inline";
          }
          console.error("Tables Excel sample failed", error);
        }).then((): void => {
          btn.disabled = false;
          isGenerating = false;
        });
      };
    });

    return { customStyle };
  },
});
</script>
