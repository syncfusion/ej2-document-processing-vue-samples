<template>
  <div>
    <div class="control-section">
      <div class="tablediv" style="font-size: 14px">
        <span class="rowdiv">
          Click the button to validate the digital signature using JavaScript PDF Library.
        </span>
      </div>
      <div class="tablediv" style="font-size: 14px">
        <div class="rowdiv">
          <div class="celldiv">
            <table style="width: 100%">
              <tr>
                <td align="left">
                  <br />
                  <button type="button" class="e-btn" id="validateBtn">
                    Validate Signature
                  </button>
                  <div class="error" id="errorMsg"></div>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
      <br />
      <textarea class="e-input" id="resultTextArea" readonly></textarea>
    </div>
    <div id="action-description">
      <p>This sample demonstrates how to validate the digital signatures in existing PDF document.</p>
    </div>
    <div id="description">
      <p>This sample demonstrates the digital signature validation features of the Syncfusion JavaScript PDF
          Library.
          It showcases how to validate existing digital signatures in PDF documents, verify signature authenticity, check
          certificate validity, and retrieve detailed signature information. The sample demonstrates certificate chain
          validation, timestamp verification, and signature integrity checking to ensure document security and compliance.
      </p>

      <p><strong>Key Features</strong></p>
      <ul>
          <li><strong>Digital signature validation</strong> - Verify the authenticity and integrity of digital signatures
              in PDF documents.</li>
          <li><strong>Certificate validation</strong> - Check the validity and chain of digital certificates used for
              signing.</li>
          <li><strong>Signature information retrieval</strong> - Extract detailed information about signatures including
              signer, timestamp, and algorithm.</li>
          <li><strong>Timestamp verification</strong> - Validate timestamp tokens to ensure signature creation time
              authenticity.</li>
          <li><strong>Certificate chain verification</strong> - Verify the complete chain of trust from root to signing
              certificate.</li>
          <li><strong>Signature integrity checking</strong> - Detect any modifications to the document after signing.</li>
      </ul>

      <p><strong>Documentation Links</strong></p>
      <ul>
          <li><a target="_blank"
                  href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature">Digital
                  Signature</a></li>
          <li><a target="_blank"
                  href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#digital-signature-validation">Validating
                  Digital Signatures</a></li>
          <li><a target="_blank"
                  href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#long-term-validation-ltvn">Long-Term Validation (LTV)</a></li>
          <li><a target="_blank"
                  href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#remove-existing-digital-signature">RemovingExisting Digital Signature</a></li>
      </ul>

      <p><strong>More Resources</strong></p>
      <ul>
          <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                  PDF Library API Reference</a></li>
          <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                  Library Overview</a></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
  .tablediv {
    font-size: 14px;
  }

  .rowdiv {
    display: block;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  .loading {
    display: none;
    margin-top: 10px;
    color: #0078d4;
  }

  .error {
    color: #d13438;
    margin-top: 10px;
  }

  #resultTextArea {
    height: 225px;
    width: 850px;
    border: 1px solid;
  }
</style>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import { PdfDocument, PdfSignatureField, RevocationType } from '@syncfusion/ej2-pdf';

export default defineComponent({
  name: 'DigitalSignatureValidationPdf',
  setup() {
    onMounted(() => {
      const button = new Button();
      button.appendTo('#validateBtn');
      (button.element as HTMLElement).onclick = async (): Promise<void> => {
        await validateSignature();
      };
    });

    // Load certificate data from file path
    async function loadCertificateData(certPath: string): Promise<Uint8Array> {
      try {
        const response = await fetch(certPath);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        return new Uint8Array(arrayBuffer);
      } catch (error) {
        throw new Error(`Failed to load certificate: ${certPath} - ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }

    // Load PDF document from file path
    async function loadPdfDocument(pdfPath: string): Promise<PdfDocument> {
      try {
        const response = await fetch(pdfPath);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        return new PdfDocument(uint8Array);
      } catch (error) {
        throw new Error(`Failed to load PDF: ${pdfPath} - ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }

    // Main validation function
    async function validateSignature(): Promise<void> {
      const resultTextArea = document.getElementById('resultTextArea') as HTMLTextAreaElement;
      const errorDiv = document.getElementById('errorMsg') as HTMLElement;
      const validateBtn = document.getElementById('validateBtn') as HTMLButtonElement;

      // Clear previous results
      resultTextArea.value = '';
      errorDiv.textContent = '';
      validateBtn.disabled = true;

      try {
        // Load the signed PDF document
        const loaded = await loadPdfDocument('https://document.syncfusion.com/content/pdf-resources/digital-signature.pdf');

        // Retrieve the first signature field
        const signature = loaded.form.fieldAt(0) as PdfSignatureField;

        // Load trusted certificates (Root, Intermediate0, Intermediate1)
        const rootBytes = await loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Root.cer');
        const int0Bytes = await loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate0.cer');
        const int1Bytes = await loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate1.cer');

        // Validate the signature using the trusted certificate collection
        const result = signature.validateSignature({
          trustedCertificates: [rootBytes, int0Bytes, int1Bytes],
          revocationValidationType: RevocationType.ocspAndCrl
        });

        // Enum-to-string maps (matching .NET output labels)
        const statusNames: Record<number, string> = { 0: 'Invalid', 1: 'Valid', 2: 'Unknown' };
        const digestNames: Record<number, string> = { 0: 'SHA1', 1: 'SHA256', 2: 'SHA384', 3: 'SHA512', 4: 'RIPEMD160' };
        const revocNames: Record<number, string> = { 0: 'None', 1: 'Good', 2: 'Unknown', 3: 'Revoked' };

        // Format date as .NET default: M/d/yyyy h:mm:ss tt (e.g. "2/3/2021 12:34:41 PM")
        // Uses UTC getters so output matches the stored UTC value regardless of local timezone
        const formatDate = (d: Date): string => {
          if (!d || !(d instanceof Date) || isNaN(d.getTime())) {
            return 'undefined';
          }
          const month: number = d.getUTCMonth() + 1;
          const day: number = d.getUTCDate();
          const year: number = d.getUTCFullYear();
          let hours: number = d.getUTCHours();
          const minutes: string = d.getUTCMinutes() < 10 ? '0' + d.getUTCMinutes() : d.getUTCMinutes().toString();
          const seconds: string = d.getUTCSeconds() < 10 ? '0' + d.getUTCSeconds() : d.getUTCSeconds().toString();
          const ampm: string = hours >= 12 ? 'PM' : 'AM';
          hours = hours % 12 || 12;
          return `${month}/${day}/${year} ${hours}:${minutes}:${seconds} ${ampm}`;
        };

        // Build output matching .NET StringBuilder pattern
        let output: string = '';
        output += `Signature is ${statusNames[result.signatureStatus] ?? result.signatureStatus}\n`;
        output += '----------Validation Summary----------\n';
        if (result.isDocumentModified) {
          output += 'The document has been altered or corrupted since the signature was applied.\n';
        } else {
          output += 'The document has not been modified since the signature was applied.\n';
        }

        // Signature certificate details — use the leaf signer cert from signerCertificates
        const leafCert = result.signerCertificates && result.signerCertificates.length > 0
          ? result.signerCertificates[0].certificate
          : null;
        if (leafCert) {
          output += `Digitally signed by ${leafCert.issuerSimpleName}\n`;
          output += `Valid From : ${formatDate(leafCert.validFrom)}\n`;
          output += `Valid To : ${formatDate(leafCert.validTo)}\n`;
        }
        output += `Signature Algorithm : ${result.signatureAlgorithm}\n`;
        output += `Hash Algorithm : ${digestNames[result.digestAlgorithm] ?? result.digestAlgorithm}\n`;

        // Revocation details
        const ocspStatus = result.revocationResult ? result.revocationResult.ocspRevocationStatus : 0;
        output += `OCSP revocation status : ${revocNames[ocspStatus] ?? ocspStatus}\n`;
        output += '\n--------Revocation Information---------\n\n';

        // Iterate signerCertificates for OCSP/CRL details
        if (result.signerCertificates) {
          for (const signerCertificate of result.signerCertificates) {
            if (signerCertificate.ocspCertificate) {
              output += '------------OCSP Certificate-------------\n\n';
              for (const item of signerCertificate.ocspCertificate.certificates) {
                output += `The OCSP Response was signed by ${item.subject}\n`;
              }
              output += `Is Embedded: ${signerCertificate.ocspCertificate.isEmbedded}\n`;
              output += `ValidFrom: ${formatDate(signerCertificate.ocspCertificate.validFrom)}\n`;
              output += `ValidTo: ${formatDate(signerCertificate.ocspCertificate.validTo)}\n\n`;
              continue;
            }
            if (signerCertificate.crlCertificate) {
              output += '------------CRL Certificate--------------\n\n';
              for (const item of signerCertificate.crlCertificate.certificates) {
                output += `The CRL was signed by ${item.subject}\n`;
              }
              output += `Is Embedded: ${signerCertificate.crlCertificate.isEmbedded}\n`;
              output += `ValidFrom: ${formatDate(signerCertificate.crlCertificate.validFrom)}\n`;
              output += `ValidTo: ${formatDate(signerCertificate.crlCertificate.validTo)}\n`;
              break;
            }
          }
        }

        // Display results in textarea
        resultTextArea.value = output;
      } catch (error: any) {
        errorDiv.textContent = error?.message || 'Error validating signature';
      } finally {
        validateBtn.disabled = false;
      }
    }

    return {};
  }
});
</script>
