/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./Samples/excel/column-chart/main.js"
/*!********************************************!*\
  !*** ./Samples/excel/column-chart/main.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/excel/column-chart/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/column-chart/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/column-chart/App.vue?vue&type=script&lang=ts"
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/column-chart/App.vue?vue&type=script&lang=ts ***!
  \*******************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-xlsx */ \"./node_modules/@syncfusion/ej2-xlsx/index.js\");\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"ColumnChartXlsIO\",\n    setup: function () {\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo(\"#columnchartbtn\");\n            btn.element.onclick = function () {\n                generateColumnChart();\n            };\n        });\n        /**\n         * Creates a sales report worksheet with formatted cells, a clustered column\n         * chart, titled axes, gridlines, legend, and data labels.\n         */\n        function generateColumnChart() {\n            // Create a new workbook and write the sales report data\n            var workbook = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.Workbook.create();\n            var sheet = workbook.activeSheet;\n            sheet.range('A1:C1').merge();\n            sheet.cell('A1').value = 'Sales Report';\n            sheet.cell('A2').value = 'Items';\n            sheet.cell('B2').value = 'Amount (in $)';\n            sheet.cell('C2').value = 'Count';\n            var items = ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals'];\n            var amounts = [2776, 1077, 2287, 1368, 3325];\n            var counts = [925, 378, 880, 581, 189];\n            for (var i = 0; i < items.length; i++) {\n                sheet.cell(3 + i, 1).value = items[i];\n                sheet.cell(3 + i, 2).number = amounts[i];\n                sheet.cell(3 + i, 3).number = counts[i];\n                sheet.cell(3 + i, 2).numberFormat = '$#,##0';\n                sheet.cell(3 + i, 3).numberFormat = '#,##0';\n            }\n            // Content-sized widths for A:C (the XLSX API has no auto-fit operation).\n            sheet.setColumnWidth(1, 24);\n            sheet.setColumnWidth(2, 18);\n            sheet.setColumnWidth(3, 14);\n            sheet.setRowHeight(1, 32);\n            sheet.setRowHeight(2, 24);\n            var cellBorder = {\n                left: { style: 'thin', color: { rgb: 'E6E6E6' } },\n                right: { style: 'thin', color: { rgb: 'E6E6E6' } },\n                top: { style: 'thin', color: { rgb: 'E6E6E6' } },\n                bottom: { style: 'thin', color: { rgb: 'E6E6E6' } }\n            };\n            sheet.cell('A1').style = {\n                font: { name: 'Verdana', bold: true, size: 24, color: { rgb: 'FFFFFF' } },\n                fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: '1F4E78' } },\n                alignment: { horizontal: 'center', vertical: 'center' },\n                border: cellBorder\n            };\n            for (var col = 1; col <= 3; col++) {\n                sheet.cell(2, col).style = {\n                    font: { name: 'Verdana', bold: true, size: 12, color: { rgb: '000000' } },\n                    fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: 'F5F5F5' } },\n                    alignment: { horizontal: col === 1 ? 'left' : 'right', vertical: 'center' },\n                    border: cellBorder\n                };\n                for (var row = 3; row <= 7; row++) {\n                    sheet.cell(row, col).style = {\n                        font: { name: 'Verdana', size: 11, color: { rgb: '000000' } },\n                        fill: {\n                            type: 'pattern',\n                            patternType: 'solid',\n                            fgColor: { rgb: '9BC2E6' }\n                        },\n                        alignment: { horizontal: col === 1 ? 'left' : 'right', vertical: 'center' },\n                        border: cellBorder\n                    };\n                }\n            }\n            // Re-apply number formats after style (style assignment can drop them)\n            for (var row = 3; row <= 7; row++) {\n                sheet.cell(row, 2).numberFormat = '$#,##0';\n                sheet.cell(row, 3).numberFormat = '#,##0';\n            }\n            // Add a clustered column chart below the data using both numeric columns\n            var chart = sheet.addChart(_syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartType.ColumnClustered, 10, 1, 560, 340, 'Sheet1!$A$2:$C$7');\n            chart.chartTitle = 'Sales Report';\n            chart.hasTitle = true;\n            chart.hasLegend = true;\n            chart.legend.position = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.LegendPosition.Bottom;\n            chart.chartTitleArea.size = 16;\n            chart.chartTitleArea.bold = true;\n            chart.chartArea.fill.type = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartFillType.Solid;\n            chart.chartArea.fill.foreColor = 'FFFFFF';\n            chart.plotArea.fill.type = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartFillType.Solid;\n            chart.plotArea.fill.foreColor = 'F7FBFF';\n            chart.plotArea.line.color = 'B4C7E7';\n            chart.plotArea.line.weightPt = 1;\n            // Category (X) axis: draw it and title it 'Items'\n            var categoryAxis = chart.primaryCategoryAxis;\n            categoryAxis.visible = true;\n            categoryAxis.title = 'Items';\n            categoryAxis.titleArea.bold = true;\n            categoryAxis.titleArea.size = 12;\n            categoryAxis.hasMajorGridLines = false;\n            categoryAxis.majorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.Outside;\n            categoryAxis.minorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.None;\n            // Value (Y) axis: draw it, title it 'Amount / Count', and grid the plot against it\n            var valueAxis = chart.primaryValueAxis;\n            valueAxis.visible = true;\n            valueAxis.title = 'Amount / Count';\n            valueAxis.titleArea.bold = true;\n            valueAxis.titleArea.size = 12;\n            valueAxis.hasMajorGridLines = true;\n            valueAxis.majorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.Outside;\n            valueAxis.minorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.None;\n            valueAxis.numberFormat = '#,##0';\n            // Data labels and distinct colors for both numeric series\n            var seriesColors = ['4472C4', 'ED7D31'];\n            for (var i = 0; i < chart.series.length; i++) {\n                var series = chart.series[i];\n                series.dataLabels.isValue = true;\n                series.dataLabels.position = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.DataLabelPosition.OutsideEnd;\n                series.dataLabels.textArea.size = 8;\n                series.dataLabels.textArea.bold = false;\n                series.serieFormat.fill.type = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartFillType.Solid;\n                series.serieFormat.fill.foreColor = seriesColors[i] || '4472C4';\n                series.serieFormat.line.color = seriesColors[i] || '4472C4';\n            }\n            // Trigger a browser download for the generated workbook.\n            workbook.save().then(function (bytes) {\n                var blob = new Blob([bytes.slice().buffer], {\n                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'\n                });\n                var link = document.createElement('a');\n                link.href = URL.createObjectURL(blob);\n                link.download = 'ColumnChart.xlsx';\n                document.body.appendChild(link);\n                link.click();\n                document.body.removeChild(link);\n                URL.revokeObjectURL(link.href);\n            });\n        }\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/column-chart/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/column-chart/App.vue?vue&type=template&id=2a91e165&ts=true"
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/column-chart/App.vue?vue&type=template&id=2a91e165&ts=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\" style=\\\"height:calc(100vh - 250px);\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tbody><tr><td> Click the button to view an Excel workbook containing a column chart generated by Vue XLSX Library. Please note that Microsoft Excel or its equivalent is required to view the resultant workbook. </td></tr><tr><td align=\\\"left\\\"><br><input type=\\\"submit\\\" id=\\\"columnchartbtn\\\" class=\\\"e-btn\\\" value=\\\"Generate Excel\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></tbody></table></div></div></div></div><div id=\\\"action-description\\\"><p> This sample demonstrates how to create a clustered column chart in an Excel worksheet. </p></div><div id=\\\"description\\\"><p> This sample shows how to create Excel charts using data from a worksheet. It also covers chart types, titles, legends, axes, data labels, and other chart elements. </p><p><strong>Key Features</strong></p><ul><li>Create charts from worksheet data.</li><li>Choose from different chart types.</li><li>Set chart titles and legends.</li><li>Customize chart axes and layout.</li><li>Add labels to data points.</li></ul><p><strong>Documentation Link</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/excel/excel-library/javascript/charts\\\">Charts</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/column-chart/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/excel/column-chart/App.vue"
/*!********************************************!*\
  !*** ./Samples/excel/column-chart/App.vue ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_2a91e165_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=2a91e165&ts=true */ \"./Samples/excel/column-chart/App.vue?vue&type=template&id=2a91e165&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/excel/column-chart/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_2a91e165_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/excel/column-chart/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/column-chart/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/column-chart/App.vue?vue&type=script&lang=ts"
/*!********************************************************************!*\
  !*** ./Samples/excel/column-chart/App.vue?vue&type=script&lang=ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/column-chart/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/column-chart/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/column-chart/App.vue?vue&type=template&id=2a91e165&ts=true"
/*!**********************************************************************************!*\
  !*** ./Samples/excel/column-chart/App.vue?vue&type=template&id=2a91e165&ts=true ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_2a91e165_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_2a91e165_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=2a91e165&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/column-chart/App.vue?vue&type=template&id=2a91e165&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/column-chart/App.vue?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"excel/column-chart/main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(self["webpackChunkej2_document_processing_vue_samples"]) ? self["webpackChunkej2_document_processing_vue_samples"] : (self["webpackChunkej2_document_processing_vue_samples"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/excel/column-chart/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;