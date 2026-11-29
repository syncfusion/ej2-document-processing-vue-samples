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
                    Click the button to generate a password-protected Excel workbook using the Vue Excel Library. Choose sheet protection to restrict editing of worksheet content or workbook protection to prevent structural changes. The password for the generated workbook is <strong>syncfusion</strong>.
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 12px; padding-bottom: 4px;">
                    <label style="display: inline-flex; align-items: center; margin-right: 16px; cursor: pointer;">
                      <input type="radio" name="protectionType" value="sheet" checked
                             style="margin-right: 6px;" />
                      Sheet Protection
                    </label>
                    <label style="display: inline-flex; align-items: center; margin-right: 16px; cursor: pointer;">
                      <input type="radio" name="protectionType" value="workbook"
                             style="margin-right: 6px;" />
                      Workbook Protection
                    </label>
                  </td>
                </tr>
                <tr>
                  <td align="left">
                    <br />
                    <input type="submit" id="protectbtn" class="e-btn"
                           value="Generate Excel"
                           style="width: 150px; text-transform: capitalize" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div id="action-description">
      <p>
        This sample demonstrates worksheet and workbook protection using the Vue Excel Library.
      </p>
    </div>

    <div id="description">
      <p>
        This sample shows how to protect an Excel workbook and its worksheets from unwanted changes. It covers password protection for workbook structure.
      </p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li>Protect the workbook structure.</li>
        <li>Protect worksheets from unwanted changes.</li>
        <li>Set passwords for protected content.</li>
        <li>Lock or unlock selected cells.</li>
        <li>Allow specific actions on worksheets.</li>
      </ul>

      <p><strong>Documentation Link</strong></p>
      <ul>
          <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/worksheet-and-workbook-protection">Worksheet and Workbook Protection</a></li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { Button } from "@syncfusion/ej2-buttons";
import { Workbook } from '@syncfusion/ej2-xlsx';

export default defineComponent({
  name: "ProtectionXlsIO",
  setup() {
    onMounted(() => {
      const btn = new Button();
      btn.appendTo("#protectbtn");
      (btn.element as HTMLElement).onclick = (): void => {
        const selectedOption = document.querySelector<HTMLInputElement>(
          'input[name="protectionType"]:checked'
        );
        const selected = (selectedOption ? selectedOption.value : 'sheet') as 'sheet' | 'workbook';
        generateProtection(selected);
      };
    });

    /**
     * Generates a password-protected workbook (sheet or workbook protection)
     * using the JavaScript XLSX Library.
     */
    function generateProtection(type: 'sheet' | 'workbook'): void {
        const password = 'syncfusion';
        const workbook = Workbook.create();
        const sheet = workbook.activeSheet;

        if (type === 'workbook') {
            sheet.cell('A1').value = 'Protected Workbook';
            sheet.cell('A1').style = { font: { bold: true, size: 14 } };
            sheet.cell('A3').value = `This workbook's structure is protected with the password "${password}".`;
            sheet.cell('A4').value = 'Sheets cannot be inserted, deleted, renamed, hidden, or moved.';
            sheet.cell('A5').value = 'To unprotect it in Excel: Review > Protect Workbook, then enter the password.';
            sheet.cell('A7').value = 'Cell contents stay editable - only the workbook structure is locked.';
            workbook.protect(password, { lockStructure: true, lockWindows: true });
            sheet.setColumnWidth(1, 72);

            workbook.save().then((bytes: Uint8Array): void => {
                const blob = new Blob([bytes.slice().buffer as ArrayBuffer], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'WorkbookProtection.xlsx';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(link.href);
            });
            return;
        }

        sheet.cell('A1').value = 'Protected Sheet';
        sheet.cell('A1').style = { font: { bold: true, size: 14 } };
        sheet.cell('A3').value = `This worksheet is protected with the password "${password}".`;
        sheet.cell('A4').value = 'To unprotect it in Excel: Review > Unprotect Sheet, then enter the password.';
        sheet.cell('A6').value = 'Locked cell (cannot be edited while protection is on)';
        sheet.cell('A6').style = { protection: { locked: true } };
        sheet.cell('A7').value = 'Unlocked cell (open for input while protection is on)';
        sheet.cell('B7').style = { protection: { locked: false } };
        sheet.protect(password, {
            allowsSelectLockedCells: true,
            allowsSelectUnlockedCells: true,
            allowsFormatCells: true
        });
        sheet.setColumnWidth(1, 55);
        sheet.setColumnWidth(2, 16);

        workbook.save().then((bytes: Uint8Array): void => {
            const blob = new Blob([bytes.slice().buffer as ArrayBuffer], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'SheetProtection.xlsx';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
        });
    }

    return {};
  },
});
</script>