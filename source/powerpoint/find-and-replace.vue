<template>
  <div>
    <div class="control-section">
      <div style="font-size: 14px">
        Click the button to view the generated PowerPoint document. Please note that Microsoft PowerPoint Viewer or Microsoft PowerPoint is required to view the resultant PowerPoint document.

        <div style="margin-top: 10px; display: flex; align-items: center">
          <span style="margin-right: 10px">Find using:</span>
          <select id="findUsing" class="e-input" style="width: auto">
            <option value="0" selected>Text</option>
            <option value="1">Regex</option>
          </select>
        </div>

        <div style="margin-top: 10px; display: flex; align-items: center; flex-wrap: wrap" id="findTextContainer">
          <span style="margin-right: 10px">Text to Find :</span>
          <input
            type="text"
            id="findText"
            class="e-input"
            value="{product}"
            style="width:300px; margin-right: 20px"
          />
          <span style="margin-right: 10px">Text to Replace :</span>
          <input
            type="text"
            id="replaceText"
            class="e-input"
            value="Service"
            style="width:300px"
          />
        </div>

        <div
          style="margin-top: 10px; display: none; align-items: center; flex-wrap: wrap"
          id="findRegexContainer"
        >
          <span style="margin-right: 10px">Regex to Find :</span>
          <input
            type="text"
            id="findRegex"
            class="e-input"
            value="{[A-Za-z]+}"
            style="width:300px; margin-right: 20px"
          />
          <span style="margin-right: 10px">Text to Replace :</span>
          <input
            type="text"
            id="replaceTextRegex"
            class="e-input"
            value="Service"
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
            <input type="checkbox" id="replaceFirst" style="margin-right: 8px; margin-top: 0px" />
            Replace only the first occurrence
          </label>
        </div>

        <div style="margin-top: 15px">
          <button type="button" id="viewTemplate" class="e-btn" style="margin-right: 10px">
            View Input Template
          </button>

          <button type="button" id="findAndReplace" class="e-btn">
            Replace
          </button>
        </div>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates how to find and replace text in a PowerPoint presentation using the <a
        href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview"
        style="text-decoration: none;">JavaScript PowerPoint library</a>.</p>
    </div>

    <div id="description">
      <p>This sample demonstrates how to find and replace text in an existing PowerPoint presentation using text matching or regular expressions.</p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li><strong>Find using text</strong> - Find and replace text with options to match case and whole word.</li>
        <li><strong>Find using regular expressions</strong> - Search and replace text based on regex patterns.</li>
        <li><strong>Replace first or all occurrences</strong> - Replace only the first occurrence or all occurrences across the presentation.</li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import { Presentation } from '@syncfusion/ej2-pptx';

export default defineComponent({
  name: 'FindAndReplacePptx',

  setup() {
    const inputTemplateUrl: string =
      'https://document.syncfusion.com/content/powerpoint-resources/FindAndReplaceInput.pptx';

    onMounted(() => {
      const viewButton: Button = new Button();
      viewButton.appendTo('#viewTemplate');
      (viewButton.element as HTMLElement).onclick = (): void => {
        downloadTemplate(inputTemplateUrl, 'FindAndReplaceInput.pptx');
      };

      const replaceButton: Button = new Button();
      replaceButton.appendTo('#findAndReplace');
      (replaceButton.element as HTMLElement).onclick = (): void => {
        void findAndReplace();
      };

      const findUsingElement = document.getElementById('findUsing') as HTMLSelectElement;
      if (findUsingElement) {
        findUsingElement.onchange = (e: Event): void => {
          isFindUsingChanged(e.target as HTMLSelectElement);
        };
      }
    });

    function isFindUsingChanged(element: HTMLSelectElement): void {
      const selectedValue = element.value;

      const findTextContainer =
        document.getElementById('findTextContainer') as HTMLDivElement;

      const findRegexContainer =
        document.getElementById('findRegexContainer') as HTMLDivElement;

      const matchCase =
        document.getElementById('matchCase') as HTMLInputElement;

      const matchWholeWord =
        document.getElementById('matchWholeWord') as HTMLInputElement;

      const replaceFirst =
        document.getElementById('replaceFirst') as HTMLInputElement;

      if (selectedValue === '1') {
        findTextContainer.style.display = 'none';
        findRegexContainer.style.display = 'block';

        matchCase.checked = false;
        matchWholeWord.checked = false;
        replaceFirst.checked = false;

        matchCase.disabled = true;
        matchWholeWord.disabled = true;
      } else {
        findTextContainer.style.display = 'block';
        findRegexContainer.style.display = 'none';

        matchCase.checked = false;
        matchWholeWord.checked = false;
        replaceFirst.checked = false;

        matchCase.disabled = false;
        matchWholeWord.disabled = false;
      }
    }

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

    async function findAndReplace(): Promise<void> {
      const response = await fetch(inputTemplateUrl);

      const pptxBytes = new Uint8Array(
        await response.arrayBuffer()
      );

      const presentation = await Presentation.open(pptxBytes);

      const findUsing =
        (document.getElementById('findUsing') as HTMLSelectElement).value;

      const replaceFirst =
        (document.getElementById('replaceFirst') as HTMLInputElement).checked;

      if (findUsing === '0') {
        const findText =
          (document.getElementById('findText') as HTMLInputElement).value;

        const replaceText =
          (document.getElementById('replaceText') as HTMLInputElement).value;

        const matchCase =
          (document.getElementById('matchCase') as HTMLInputElement).checked;

        const matchWholeWord =
          (document.getElementById('matchWholeWord') as HTMLInputElement)
            .checked;

        if (replaceFirst) {
          const textSelection = presentation.find(
            findText,
            matchCase,
            matchWholeWord
          );

          if (textSelection) {
            textSelection.getAsOneTextPart().text = replaceText;
          }
        } else {
          const textSelections = presentation.findAll(
            findText,
            matchCase,
            matchWholeWord
          );

          for (const textSelection of textSelections) {
            textSelection.getAsOneTextPart().text = replaceText;
          }
        }
      } else {
        const regexPattern =
          (document.getElementById('findRegex') as HTMLInputElement).value;

        const replaceText =
          (document.getElementById('replaceTextRegex') as HTMLInputElement)
            .value;

        const regex = new RegExp(regexPattern, 'g');

        const textSelections = presentation.findAll(regex);

        for (const textSelection of textSelections) {
          textSelection.getAsOneTextPart().text = replaceText;
        }
      }

      await presentation.save('FindAndReplace.pptx');
    }

    return {};
  }
});
</script>