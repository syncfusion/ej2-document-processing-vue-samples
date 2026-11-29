<template>
  <div class="control-section">
    <div class="tablediv">
      <span class="rowdiv">
        Click the button to find text in PDF document using JavaScript PDF Library.
      </span>
      <div class="tablediv">
        <div class="rowdiv">
          <br>
          <text class="text-class">Choose a PDF file to perform find text</text>
          <div class="celldiv">
            <table>
              <tr>
                <td align="left">
                  <input ref="fileInputRef" id="file-input" class="file-input" type="file" accept="application/pdf" @change="handleFileChange">
                  <label for="file-input" class="e-btn choose-btn">Choose File</label>&nbsp;
                  <span class="file-name">{{ filenameDisplay }}</span>
                </td>
              </tr>
              <tr>
                <td align="left">
                  <strong><text for="searchText">Enter the text to search in the PDF:</text></strong>
                  <input ref="searchTextInputRef" id="searchText" class="e-input" type="text" placeholder="Enter text to find" value="PDF">
                </td>
              </tr>
              <tr>
                <td align="left">
                  <label style="display: inline-flex; align-items: center; margin-right: 30px;">
                    <input ref="matchCaseCheckboxRef" type="checkbox" style="margin-right: 8px; margin-top: 0px;">
                    Match Case
                  </label>
                  <label style="display: inline-flex; align-items: center;">
                    <input ref="wholeWordCheckboxRef" type="checkbox" style="margin-right: 8px; margin-top: 0px;">
                    Whole Word
                  </label>
                </td>
              </tr>
              <tr>
                <td align="left">
                  <button ref="findBtnRef" id="findBtn" class="e-btn" type="button">Find Text</button>
                </td>
              </tr>
              <tr>
                <td align="left">
                  <strong><text for="resultTextarea">Find Text Results:</text></strong>
                  <textarea ref="resultTextareaRef" id="resultTextarea" style="height: 200px; background: transparent;" readonly></textarea>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
      <div ref="errorMessageRef" class="error"></div>
      <div ref="successMessageRef" class="success"></div>
    </div>
  </div>
  <div id="action-description">
    <p>This sample demonstrates how to search for specific text in a PDF document and retrieve the pages where the text
        appears.</p>
  </div>
  <div id="description">
    <p>This sample demonstrates the comprehensive text search and find features of the Syncfusion JavaScript PDF
        Library.
        It showcases how to search for specific text in PDF documents with advanced search options including
        case-sensitive matching and whole-word searching. The sample demonstrates how to locate text occurrences,
        retrieve page numbers, and enable quick navigation to search results within PDF documents.</p>

    <p><strong>Key Features</strong></p>
    <ul>
        <li><strong>Text search functionality</strong> - Search for specific text strings within PDF documents and
            retrieve all occurrences.</li>
        <li><strong>Case-sensitive search</strong> - Perform case-sensitive text searches to find exact matches with
            matching letter case.</li>
        <li><strong>Whole word search</strong> - Search for complete words only, excluding partial word matches within
            larger words.</li>
        <li><strong>Page-level results</strong> - Retrieve page numbers and locations where search text is found for
            quick navigation.</li>
        <li><strong>Multiple occurrences</strong> - Find all instances of search text throughout the entire document.
        </li>
        <li><strong>Search result navigation</strong> - Retrieve position information to enable direct navigation to
            search results.</li>
    </ul>

    <p><strong>Documentation Links</strong></p>
    <ul>
        <li><a target="_blank"
                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#find-text">Text
                Search</a></li>
        <li><a target="_blank"
                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#search-for-multiple-text-values-and-get-the-bounds">Searching
                Multiple Text in PDF</a></li>
    </ul>

    <p><strong>More Resources</strong></p>
    <ul>
        <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                PDF Library API Reference</a></li>
        <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                Library Overview</a></li>
    </ul>
</div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { PdfDataExtractor, TextSearchResult } from '@syncfusion/ej2-pdf-data-extract';
import { PdfDocument } from '@syncfusion/ej2-pdf';
import { Button } from '@syncfusion/ej2-buttons';

interface Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface OccurrenceInfo {
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export default defineComponent({
  setup() {

    const DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
    const DEFAULT_FILENAME = 'PDF Succinctly.pdf';

    let selectedFile: File | null = null;
    let currentPdfUrl: string = DEFAULT_PDF_URL;

    // Refs
    const fileInputRef = ref<HTMLInputElement>();
    const searchTextInputRef = ref<HTMLInputElement>();
    const resultTextareaRef = ref<HTMLTextAreaElement>();
    const errorMessageRef = ref<HTMLDivElement>();
    const successMessageRef = ref<HTMLDivElement>();
    const matchCaseCheckboxRef = ref<HTMLInputElement>();
    const wholeWordCheckboxRef = ref<HTMLInputElement>();
    const findBtnRef = ref<HTMLButtonElement>();

    const filenameDisplay = ref<string>(DEFAULT_FILENAME);

    // File input change handler
    const handleFileChange = (): void => {
      const file = fileInputRef.value?.files?.[0];
      if (file) {
        selectedFile = file;
        filenameDisplay.value = file.name;
        clearMessages();
      }
    };

    // Helper function to read file as bytes
    const readFileAsBytes = (file: File): Promise<Uint8Array> => {
      return new Promise((resolve, reject): void => {
        const reader = new FileReader();
        reader.onload = (): void => {
          if (reader.result instanceof ArrayBuffer) {
            resolve(new Uint8Array(reader.result));
          } else {
            reject(new Error('Failed to read file'));
          }
        };
        reader.onerror = (): void => {
          reject(new Error('File reading error'));
        };
        reader.readAsArrayBuffer(file);
      });
    };

    // Helper function to fetch PDF from URL
    const readFromPdfResources = async (url: string): Promise<Uint8Array> => {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch PDF: ${res.status} ${res.statusText}`);
      }
      const buf = await res.arrayBuffer();
      return new Uint8Array(buf);
    };

    // Helper function to show error message
    const showError = (message: string): void => {
      if (errorMessageRef.value) {
        errorMessageRef.value.textContent = message;
        errorMessageRef.value.style.display = 'block';
      }
      if (successMessageRef.value) {
        successMessageRef.value.style.display = 'none';
      }
    };

    // Helper function to show success message
    const showSuccess = (message: string): void => {
      if (successMessageRef.value) {
        successMessageRef.value.textContent = message;
        successMessageRef.value.style.display = 'block';
      }
      if (errorMessageRef.value) {
        errorMessageRef.value.style.display = 'none';
      }
    };

    // Helper function to clear messages
    const clearMessages = (): void => {
      if (errorMessageRef.value) {
        errorMessageRef.value.style.display = 'none';
        errorMessageRef.value.textContent = '';
      }
      if (successMessageRef.value) {
        successMessageRef.value.style.display = 'none';
        successMessageRef.value.textContent = '';
      }
    };

    // Find text button click handler
    const handleFindText = async (): Promise<void> => {
      const searchText = searchTextInputRef.value?.value.trim() || '';

      if (!searchText) {
        showError('Please enter text to search.');
        return;
      }

      clearMessages();
      if (resultTextareaRef.value) {
        resultTextareaRef.value.value = '';
      }

      try {
        // Determine which PDF to use
        let pdfBytes: Uint8Array;
        if (selectedFile) {
          pdfBytes = await readFileAsBytes(selectedFile);
        } else {
          pdfBytes = await readFromPdfResources(currentPdfUrl);
        }

        // Create PDF document instance
        const pdf = new PdfDocument(pdfBytes);

        // Use PdfDataExtractor to find text with options
        const extractor = new PdfDataExtractor(pdf);
        const options = {
          caseSensitive: matchCaseCheckboxRef.value?.checked || false,
          wholeWord: wholeWordCheckboxRef.value?.checked || false
        };
        const results: TextSearchResult = extractor.findTextSync(searchText, options);

        const occurrences: OccurrenceInfo[] = [];
        let totalMatches = 0;

        // Collect all occurrences with coordinates
        results.searchResults.forEach((boundsCollection: Rectangle[], pageNumber: number): void => {
          boundsCollection.forEach((rectangle: Rectangle): void => {
            occurrences.push({
              pageNumber: pageNumber,
              x: rectangle.x,
              y: rectangle.y,
              width: rectangle.width,
              height: rectangle.height
            });
            totalMatches++;
          });
        });

        pdf.destroy();

        // Display results
        if (totalMatches > 0) {
          let resultText = `The text "${searchText}" appears ${totalMatches} times in this document\n`;

          occurrences.forEach((occurrence: OccurrenceInfo, index: number): void => {
            resultText += `Occurrence ${index + 1} is on page ${occurrence.pageNumber} with the following coordinates: `;
            resultText += `X:${occurrence.x}; Y:${occurrence.y}; Width:${occurrence.width}; Height:${occurrence.height}\n`;
          });

          if (resultTextareaRef.value) {
            resultTextareaRef.value.value = resultText;
          }
          showSuccess(`Search complete. Found ${totalMatches} match(es).`);
        } else {
          if (resultTextareaRef.value) {
            resultTextareaRef.value.value = `No matches found for "${searchText}" in the PDF.`;
          }
          showError('Search complete. No matches found.');
        }
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'An error occurred during search';
        showError(errorMsg);
      }
    };

    // Initialize component
    onMounted((): void => {
      const findButton = new Button();
      if (findBtnRef.value) {
        findBtnRef.value.addEventListener('click', handleFindText);
      }
      // Set default search text
      if (searchTextInputRef.value) {
        searchTextInputRef.value.value = 'PDF';
      }
    });

    return {
      fileInputRef,
      searchTextInputRef,
      resultTextareaRef,
      errorMessageRef,
      successMessageRef,
      matchCaseCheckboxRef,
      wholeWordCheckboxRef,
      findBtnRef,
      filenameDisplay,
      handleFileChange,
      handleFindText
    };
  }
});
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}
td {
  vertical-align: top;
}
label {
  display: block;
  margin-bottom: 10px;
  font-weight: 500;
}
#searchText {
  margin-left: 15px;
  margin-bottom: 10px;
  width: 200px;
}
textarea {
  width: 100%;
  height: 100px;
  resize: vertical;
}
.error {
  color: #d32f2f;
  margin-top: 10px;
  padding: 10px;
  background-color: #ffebee;
  border-radius: 4px;
  display: none;
}
.success {
  color: #388e3c;
  margin-top: 10px;
  padding: 10px;
  background-color: #e8f5e9;
  border-radius: 4px;
  display: none;
}
.choose-btn {
  margin-top: 15px;
  max-width: 150px;
  display: inline-flex;
}
.file-input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}
.file-name {
  color: #6b7280;
  margin-left: 8px;
}
#findBtn {
  width: 150px;
  margin-bottom: 15px;
}
.text-class {
  font-weight: bold;
}
</style>
