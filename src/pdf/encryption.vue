<template>
  <div>
    <div class="control-section">
      <div style="font-size:14px">
        <p>Click the button below to view a PDF created with JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.</p>
      </div>

      <div class="tablediv" style="font-size:14px; margin-top:20px;">
        <div class="card">
          <div class="card-title">Encryption Settings</div>
          <div class="card-body">
            <div class="form-row">
              <label class="e-label">Encryption Type:</label>
              <div class="form-group">
                <label class="radio-label">
                  <input type="radio" class="radio-btn" id="encrypt40RC4" name="encryptionType" value="40_RC4" />
                  40 Bit RC4
                </label>
                <label class="radio-label">
                  <input type="radio" class="radio-btn" id="encrypt128RC4" name="encryptionType" value="128_RC4" />
                  128 Bit RC4
                </label>
                <label class="radio-label">
                  <input type="radio" class="radio-btn" id="encrypt128AES" name="encryptionType" value="128_AES" checked />
                  128 Bit AES
                </label>
                <label class="radio-label">
                  <input type="radio" class="radio-btn" id="encrypt256AES" name="encryptionType" value="256_AES" />
                  256 Bit AES
                </label>
                <label class="radio-label">
                  <input type="radio" class="radio-btn" id="encrypt256Rev6" name="encryptionType" value="256_AES_Revision_6" />
                  256 Bit AES Revision 6
                </label>
              </div>
            </div>

            <div class="form-row">
              <label class="e-label" for="userPassword">User Password:</label>
              <input type="text" id="userPassword" placeholder="Enter user password" />
            </div>

            <div class="form-row">
              <label class="e-label" for="ownerPassword">Owner Password:</label>
              <input type="text" id="ownerPassword" placeholder="Enter owner password" />
            </div>

            <div class="create-btn-row">
              <button id="encryptPdfBtn" class="e-btn">
                Encrypt PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="action-description">
        <p>
          This sample demonstrates how to encrypt the PDF document with encryption standards like 40-bit RC4, 128-bit RC4, 128-bit AES, 256-bit AES Revision 6 (PDF 1.7 Extension Level 3) and advanced encryption standard 256-bit AES Revision 6 (PDF 2.0) to protect documents against unauthorized access.
        </p>
      </div>
      <div id="description">
          <p>This sample demonstrates the PDF encryption and password protection features of the Syncfusion
              JavaScript PDF Library.
              It showcases creating encrypted PDF documents with multiple encryption standards (40-bit RC4, 128-bit RC4,
              128-bit AES, 256-bit AES, and 256-bit AES Revision 6). The sample demonstrates how to set user and owner
              passwords for access control, manage document permissions, and protect sensitive documents against
              unauthorized access.</p>

          <p><strong>Key Features</strong></p>
          <ul>
              <li><strong>Multiple encryption standards</strong> - Support for 40-bit RC4, 128-bit RC4, 128-bit AES,
                  256-bit AES (PDF 1.7), and 256-bit AES Revision 6 (PDF 2.0) encryption.</li>
              <li><strong>User password protection</strong> - Set user passwords to restrict document opening and require
                  authentication.</li>
              <li><strong>Owner password control</strong> - Set owner passwords to control permissions and enable document
                  editing by authorized users only.</li>
              <li><strong>Dual password support</strong> - Apply both user and owner passwords for comprehensive access
                  and permission control.</li>
              <li><strong>Permission management</strong> - Control specific user permissions including printing, copying,
                  editing, and annotation capabilities.</li>
              <li><strong>Password modification</strong> - Change or remove passwords from existing encrypted documents.
              </li>
          </ul>

          <p><strong>Documentation Links</strong></p>
          <ul>
              <li><a target="_blank"
                      href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption">Encryption</a></li>
              <li><a target="_blank"
                      href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#protect-an-existing-pdf-document">Protect an Existing PDF Document</a></li>
              <li><a target="_blank"
                      href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#changing-the-password-of-a-pdf-document">Changing
                      Passwords</a></li>
              <li><a target="_blank"
                      href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#change-the-permissions-of-a-pdf-document">Managing
                      Permissions</a></li>
          </ul>

          <p><strong>More Resources</strong></p>
          <ul>
              <li><a target="_blank"
                      href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                      PDF Library API Reference</a></li>
              <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                      Library Overview</a></li>
          </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .control-section {
    padding: 12px;
  }

  #ownerPassword, #userPassword {
        background: transparent;
  }

  .tablediv {
    margin-top: 20px;
  }

  .form-group label {
    font-weight: 600;
  }

  .radio-label {
    display: inline-flex;
    align-items: center;
    margin-right: 30px;
    margin-top: 7px;
    cursor: pointer;
    font-weight: normal;
  }

  .radio-label input[type="radio"] {
    margin-right: 8px;
    margin-top: -1px;
    cursor: pointer;
  }

  .card {
    border: 1px solid var(--e-border-color, #ddd);
    border-radius: 4px;
    margin-bottom: 16px;
    background: transparent;
  }

  .card-title {
    font-weight: 600;
    padding: 10px 12px;
    border-bottom: 1px solid var(--e-border-color, #eee);
    background: transparent;
  }

  .e-label {
    min-width: 200px;
    color: inherit;
    font-weight: bold;
  }

  .card-body {
    padding: 12px;
  }

  .form-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
    flex-wrap: wrap;
  }

  .form-group {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 0px;
    align-items: center;
  }

  input[type="text"],
  input[type="password"],
  select {
    width: 300px;
    max-width: 100%;
    padding: 8px 12px;
    border: 1px solid var(--e-border-color, #ccc);
    border-radius: 4px;
    font-size: 14px;
    color: inherit;
    box-sizing: border-box;
  }

  .create-btn-row {
    display: flex;
    gap: 12px;
    margin-top: 10px;
  }

  #encryptPdfBtn {
    width: 150px;
  }
</style>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import {
  PdfDocument,
  PdfPageSettings,
  PdfMargins,
  PdfPage,
  PdfGraphics,
  PdfBrush,
  PdfFont,
  PdfFontFamily,
  PdfFontStyle,
  PdfEncryptionType
} from '@syncfusion/ej2-pdf';

export default defineComponent({
  name: 'EncryptionPdf',
  setup() {
    onMounted(() => {
      // Set default values for password inputs
      const userPasswordEl = document.getElementById('userPassword') as HTMLInputElement | null;
      const ownerPasswordEl = document.getElementById('ownerPassword') as HTMLInputElement | null;

      if (userPasswordEl) userPasswordEl.value = 'password';
      if (ownerPasswordEl) ownerPasswordEl.value = 'syncfusion';

      // Wire up button click handler
      const encryptBtn = new Button();
      encryptBtn.appendTo('#encryptPdfBtn');
      (encryptBtn.element as HTMLElement).onclick = async (): Promise<void> => {
        await encryptPdf();
      };

      // Expose function globally for debugging/consistency
      (window as any).encryptPdf = encryptPdf;
    });

    function getSelectedRadio(name: string): string | null {
      const el = document.querySelector(`input[name="${name}"]:checked`) as HTMLInputElement | null;
      return el ? el.value : null;
    }

    async function readFromPdfResources(fileName: string): Promise<Uint8Array> {
      const res = await fetch(fileName);
      if (!res.ok) throw new Error(`Failed to fetch ${fileName}: ${res.status} ${res.statusText}`);
      const buf = await res.arrayBuffer();
      return new Uint8Array(buf);
    }

    async function encryptPdf(): Promise<void> {
      const encryptionType = getSelectedRadio('encryptionType');
      const userPassword = (document.getElementById('userPassword') as HTMLInputElement | null)?.value || 'password';
      const ownerPassword = (document.getElementById('ownerPassword') as HTMLInputElement | null)?.value || 'syncfusion';

      // Create PDF document
      let pdf: PdfDocument = new PdfDocument();
      let settings: PdfPageSettings = new PdfPageSettings({ margins: new PdfMargins(0) });
      let page: PdfPage = pdf.addPage(settings);
      let graphics: PdfGraphics = page.graphics;

      // Set up fonts and brushes
      let black: PdfBrush = new PdfBrush({ r: 0, g: 0, b: 0 });
      let font: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 14, PdfFontStyle.bold);
      let smallFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 11, PdfFontStyle.bold);

      // Map encryption type to PdfEncryptionType enum
      let encType: PdfEncryptionType = PdfEncryptionType.aesBit128;

      switch (encryptionType) {
        case '40_RC4':
          encType = PdfEncryptionType.rc4Bit40;
          break;
        case '128_RC4':
          encType = PdfEncryptionType.rc4Bit128;
          break;
        case '128_AES':
          encType = PdfEncryptionType.aesBit128;
          break;
        case '256_AES':
          encType = PdfEncryptionType.aesBit256Rev5;
          break;
        case '256_AES_Revision_6':
          encType = PdfEncryptionType.aesBit256Rev6;
          break;
      }

      // Set security with setSecurity method
      pdf.setSecurity({
        userPassword: userPassword,
        ownerPassword: ownerPassword,
        encryptionType: encType
      });

      // Extract key size and algorithm from encryption type
      let keySize = '';
      let algorithm = '';

      if (encryptionType) {
        // Extract key size: 40, 128, or 256
        const keySizeMatch = encryptionType.match(/(\d+)/);
        keySize = keySizeMatch ? keySizeMatch[1] : '';

        // Extract algorithm: RC4 or AES
        if (encryptionType.includes('RC4')) {
          algorithm = 'RC4';
        } else if (encryptionType.includes('AES')) {
          algorithm = 'AES';
        }
      }

      // Create content text
      let text = "Security options:\n\n" +
        `KeySize: ${keySize}\n\n` +
        `Encryption Algorithm: ${algorithm}\n\n` +
        `Owner Password: ${ownerPassword}\n\n` +
        `Permissions: Print, FullQualityPrint\n\n` +
        `User Password: ${userPassword}`;

      // Draw text on page
      graphics.drawString("Document is Encrypted with following settings", font, { x: 10, y: 20, width: 500, height: 100 }, black as any);
      graphics.drawString(text, smallFont, { x: 40, y: 80, width: 500, height: 400 }, black as any);

      // Save and download PDF
      pdf.save('Secure.pdf');
      pdf.destroy();

      showNote('PDF encrypted and downloaded successfully!');
    }

    function ensureNoteHost(): HTMLDivElement {
      let host = document.getElementById('noteMessage') as HTMLDivElement | null;
      if (!host) {
        host = document.createElement('div');
        host.id = 'noteMessage';
        host.style.display = 'none';
        host.style.position = 'fixed';
        host.style.top = '20px';
        host.style.right = '20px';
        host.style.backgroundColor = '#4caf50';
        host.style.color = 'white';
        host.style.padding = '16px';
        host.style.borderRadius = '4px';
        host.style.zIndex = '10000';
        host.style.maxWidth = '300px';
        document.body.appendChild(host);
      }
      return host;
    }

    function showNote(msg: string): void {
      const noteEl = ensureNoteHost();
      noteEl.textContent = msg;
      noteEl.style.display = 'block';
      try {
        setTimeout(() => hideNote(), 5000);
      } catch { }
    }

    function hideNote(): void {
      const noteEl = document.getElementById('noteMessage') as HTMLDivElement | null;
      if (noteEl) noteEl.style.display = 'none';
    }

    return {};
  }
});
</script>
