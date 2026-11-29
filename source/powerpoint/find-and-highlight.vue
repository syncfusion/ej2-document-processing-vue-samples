<template>
  <div>
    <div class="control-section">
      <div style="font-size: 14px">
        Click the button to view the generated PowerPoint document. Please note that Microsoft PowerPoint Viewer or Microsoft PowerPoint is required to view the resultant PowerPoint document.

        <div style="margin-top: 10px; display: flex; align-items: center">
          <span style="margin-right: 10px">Text to Highlight :</span>
          <input
            type="text"
            id="searchText"
            class="e-input"
            value="product"
            style="width:300px"
          />
        </div>

        <div style="margin-top: 10px; display: flex; align-items: center; flex-wrap: wrap">
          <label style="display: inline-flex; align-items: center; margin-right: 25px; font-weight: normal; cursor: pointer">
            <input type="checkbox" id="matchCase" style="margin-right: 8px; margin-top: 0px" />
            Match case
          </label>

          <label style="display: inline-flex; align-items: center; margin-right: 25px; font-weight: normal; cursor: pointer">
            <input type="checkbox" id="matchWholeWord" style="margin-right: 8px; margin-top: 0px" />
            Match whole word
          </label>

          <label style="display: inline-flex; align-items: center; font-weight: normal; cursor: pointer">
            <input type="checkbox" id="highlightFirst" style="margin-right: 8px; margin-top: 0px" />
            Highlight only the first occurrence
          </label>
        </div>

        <div style="margin-top: 15px">
          <button type="button" id="viewTemplate" class="e-btn" style="margin-right: 10px">
            View Input Template
          </button>

          <button type="button" id="findAndHighlight" class="e-btn">
            Highlight
          </button>
        </div>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates how to find and highlight text in a PowerPoint presentation using the <a
        href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview"
        style="text-decoration: none;">JavaScript PowerPoint library</a>.</p>
    </div>

    <div id="description">
      <p>This sample demonstrates how to search for text and apply highlight color to matching text parts in an existing PowerPoint presentation.</p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li><strong>Find text</strong> - Search for text with options to match case and whole word.</li>
        <li><strong>Highlight text</strong> - Apply a highlight color to matching text selections across slides.</li>
        <li><strong>Highlight first or all occurrences</strong> - Highlight only the first occurrence or all occurrences across the presentation.</li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import { Presentation } from '@syncfusion/ej2-pptx';

export default defineComponent({
  name: 'FindAndHighlightPptx',

  setup() {
    const inputTemplateUrl: string =
      'https://document.syncfusion.com/content/powerpoint-resources/FindAndHighlightInput.pptx';

    onMounted(() => {
      const viewButton: Button = new Button();
      viewButton.appendTo('#viewTemplate');
      (viewButton.element as HTMLElement).onclick = (): void => {
        downloadTemplate(inputTemplateUrl, 'FindAndHighlightInput.pptx');
      };

      const highlightButton: Button = new Button();
      highlightButton.appendTo('#findAndHighlight');
      (highlightButton.element as HTMLElement).onclick = (): void => {
        void findAndHighlight();
      };
    });

    function downloadTemplate(url: string, fileName: string): void {
      fetch(url, { cache: 'no-cache' })
        .then((res: Response) => {
          if (!res.ok) {
            throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);
          }
          return res.blob();
        })
        .then((blob: Blob) => {
          const objectUrl: string = URL.createObjectURL(blob);
          const a: HTMLAnchorElement = document.createElement('a');
          a.href = objectUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(objectUrl);
        })
        .catch((err: Error) => {
          console.error('View Template failed:', err);
        });
    }

    async function findAndHighlight(): Promise<void> {
      const searchText = (document.getElementById('searchText') as HTMLInputElement).value;
      const matchCase = (document.getElementById('matchCase') as HTMLInputElement).checked;
      const matchWholeWord = (document.getElementById('matchWholeWord') as HTMLInputElement).checked;
      const highlightFirst = (document.getElementById('highlightFirst') as HTMLInputElement).checked;

      // Open existing presentation
      const response = await fetch(inputTemplateUrl);

      const pptxBytes = new Uint8Array(
        await response.arrayBuffer()
      );

      const presentation = await Presentation.open(pptxBytes);

      if (highlightFirst) {
        const textSelection = presentation.find(
          searchText,
          matchCase,
          matchWholeWord
        );

        if (textSelection) {
          const textPart = textSelection.getAsOneTextPart();
          textPart.font.highlightColor = '#FBF719';
        }
      } else {
        const textSelections = presentation.findAll(
          searchText,
          matchCase,
          matchWholeWord
        );

        for (const textSelection of textSelections) {
          const textPart = textSelection.getAsOneTextPart();
          textPart.font.highlightColor = '#FBF719';
        }
      }

      await presentation.save('FindAndHighlight.pptx');
    }

    return {};
  }
});
</script>