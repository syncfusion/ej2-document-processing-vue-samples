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

/***/ "./Samples/excel/yearly-sales/main.js"
/*!********************************************!*\
  !*** ./Samples/excel/yearly-sales/main.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/excel/yearly-sales/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/yearly-sales/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/yearly-sales/App.vue?vue&type=script&lang=ts"
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/yearly-sales/App.vue?vue&type=script&lang=ts ***!
  \*******************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-xlsx */ \"./node_modules/@syncfusion/ej2-xlsx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\nfunction solidFill(rgb) {\n    return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };\n}\nvar XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';\nfunction downloadBytes(bytes, fileName) {\n    var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });\n    var link = document.createElement('a');\n    link.href = URL.createObjectURL(blob);\n    link.download = fileName;\n    document.body.appendChild(link);\n    link.click();\n    document.body.removeChild(link);\n    URL.revokeObjectURL(link.href);\n}\nfunction applyStyle(sheet, addresses, style) {\n    for (var _i = 0, addresses_1 = addresses; _i < addresses_1.length; _i++) {\n        var address = addresses_1[_i];\n        sheet.cell(address).style = style;\n    }\n}\nvar MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];\nvar INTERNET_SALES = [226170, 212259, 181079, 188809, 198195, 235524, 185786, 196745, 164897, 175673, 212896, 325634];\nvar RESELLER_SALES = [170234, 189456, 168795, 143567, 163567, 163546, 143787, 149898, 153784, 164289, 172453, 223430];\nvar UNIT_PRICES = [202, 204, 191, 223, 203, 185, 198, 196, 220, 218, 299, 185];\nvar CUSTOMERS = [1861, 1522, 1410, 1488, 1781, 2155, 1657, 1767, 1448, 1556, 1928, 2956];\nvar KPI_COLORS = ['9BC2E6', 'F4B084', 'FFD966', 'A9D08E'];\nvar SALES_GRID_COLOR = 'BFBFBF';\nvar SALES_GRAY_TEXT = '7F7F7F';\nvar CHART_COLUMN_WIDTHS = [3.44, 11, 11, 0.92, 11, 11, 3.44];\nfunction salesEdge() {\n    return { style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Thin, color: { rgb: SALES_GRID_COLOR } };\n}\nfunction applyCardStyle(sheet, addresses, color, label, numberFormat) {\n    // Label cards have a bottom border, value cards have a top border.\n    var border = label\n        ? { left: salesEdge(), right: salesEdge(), bottom: salesEdge() }\n        : { left: salesEdge(), right: salesEdge(), top: salesEdge() };\n    applyStyle(sheet, addresses, {\n        font: label ? { color: { rgb: SALES_GRAY_TEXT } } : { size: 18, bold: true },\n        fill: solidFill(color),\n        alignment: { horizontal: 'center', vertical: 'center' },\n        border: border\n    });\n    if (numberFormat) {\n        for (var _i = 0, addresses_2 = addresses; _i < addresses_2.length; _i++) {\n            var address = addresses_2[_i];\n            sheet.cell(address).numberFormat = numberFormat;\n        }\n    }\n}\nfunction columnWidthInPoints(widthChars) {\n    var widthPixels = Math.floor(((256 * widthChars + Math.floor(128 / 7)) / 256) * 7);\n    return widthPixels * 0.75;\n}\nfunction addMonthlyChart(sheet, type, startRow, endRow, dataRange) {\n    var chartWidth = CHART_COLUMN_WIDTHS.reduce(function (width, columnWidth) { return width + columnWidthInPoints(columnWidth); }, 0);\n    var chartHeight = (endRow - startRow - 2) * 15;\n    return sheet.addChart(type, startRow, 1, chartWidth, chartHeight, dataRange);\n}\nfunction populateSalesData(dataSheet) {\n    dataSheet.setColumnWidth(2, 23);\n    dataSheet.setColumnWidth(3, 23);\n    dataSheet.setColumnWidth(4, 10);\n    dataSheet.setColumnWidth(5, 10);\n    ['Months', 'Internet Sales Amount', 'Reseller Sales Amount', 'Unit Price', 'Customers'].forEach(function (header, index) {\n        dataSheet.cell(1, index + 1).value = header;\n    });\n    MONTHS.forEach(function (month, index) {\n        var row = index + 2;\n        dataSheet.cell(row, 1).value = month;\n        dataSheet.cell(row, 2).number = INTERNET_SALES[index];\n        dataSheet.cell(row, 3).number = RESELLER_SALES[index];\n        dataSheet.cell(row, 4).number = UNIT_PRICES[index];\n        dataSheet.cell(row, 5).number = CUSTOMERS[index];\n    });\n    dataSheet.cell('A14').value = 'Total';\n    dataSheet.cell('B14').formula = '=SUM(B2:B13)';\n    dataSheet.cell('C14').formula = '=SUM(C2:C13)';\n    dataSheet.cell('D14').formula = '=AVERAGE(D2:D13)';\n    dataSheet.cell('E14').formula = '=SUM(E2:E13)';\n    dataSheet.cell('B17').value = '2018 Sales';\n    dataSheet.cell('C17').number = 3845634;\n    dataSheet.cell('B18').value = '2018 Sales';\n    dataSheet.cell('C18').formula = '=B14+C14';\n    dataSheet.cell('B19').value = 'Gain %';\n    dataSheet.cell('C19').formula = '=(C18-C17)/10000000';\n    dataSheet.cell('C19').numberFormat = '0.00%';\n    dataSheet.cell('C17').numberFormat = '_($ #,##0.00';\n    dataSheet.cell('C18').numberFormat = '_($ #,##0.00';\n    for (var row = 2; row <= 14; row++) {\n        for (var column = 2; column <= 4; column++) {\n            dataSheet.cell(row, column).numberFormat = '_($ #,##0.00';\n        }\n    }\n    var greenHeader = { font: { bold: true }, fill: solidFill('C6E0B4') };\n    applyStyle(dataSheet, ['A1', 'B1', 'C1', 'D1', 'E1'], greenHeader);\n    applyStyle(dataSheet, ['A14', 'B14', 'C14', 'D14', 'E14'], greenHeader);\n}\nfunction addDashboardCards(sheet) {\n    ['B14:C14', 'B15:C15', 'B17:C17', 'B18:C18', 'E14:F14', 'E15:F15', 'E17:F17', 'E18:F18'].forEach(function (range) {\n        sheet.range(range).merge();\n    });\n    sheet.cell('B14').value = '$ 4.51 M';\n    sheet.cell('E14').formula = '=Data!D14';\n    sheet.cell('B17').formula = '=Data!C19';\n    sheet.cell('E17').formula = '=Data!E14';\n    sheet.cell('B15').value = 'Sales Amount';\n    sheet.cell('E15').value = 'Average Unit Price';\n    sheet.cell('B18').value = 'Gross Profit Margin';\n    sheet.cell('E18').value = 'Customer Count';\n    applyCardStyle(sheet, ['B14', 'C14'], KPI_COLORS[0], false, '$#,##0.00');\n    applyCardStyle(sheet, ['E14', 'F14'], KPI_COLORS[1], false, '$#,##0.00');\n    applyCardStyle(sheet, ['B17', 'C17'], KPI_COLORS[2], false, '0.00%');\n    applyCardStyle(sheet, ['E17', 'F17'], KPI_COLORS[3], false, '#,###');\n    applyCardStyle(sheet, ['B15', 'C15'], KPI_COLORS[0], true);\n    applyCardStyle(sheet, ['E15', 'F15'], KPI_COLORS[1], true);\n    applyCardStyle(sheet, ['B18', 'C18'], KPI_COLORS[2], true);\n    applyCardStyle(sheet, ['E18', 'F18'], KPI_COLORS[3], true);\n}\nfunction createYearlySalesWorkbook() {\n    var workbook = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.Workbook.create();\n    var sheet = workbook.activeSheet;\n    sheet.name = 'Sales Report';\n    sheet.isGridLinesVisible = false;\n    var dataSheet = workbook.addSheet('Data');\n    CHART_COLUMN_WIDTHS.forEach(function (width, index) {\n        sheet.setColumnWidth(index + 1, width);\n    });\n    sheet.setRowHeight(1, 22.5);\n    for (var row = 2; row <= 32; row++) {\n        sheet.setRowHeight(row, 15);\n    }\n    [[13, 12], [14, 21], [15, 15], [16, 3], [17, 21], [18, 15], [19, 12]].forEach(function (_a) {\n        var row = _a[0], height = _a[1];\n        sheet.setRowHeight(row, height);\n    });\n    sheet.range('A1:G1').merge();\n    sheet.cell('A1').value = 'Yearly Sales';\n    sheet.cell('A1').style = {\n        font: { size: 14, bold: true },\n        fill: solidFill(KPI_COLORS[0]),\n        alignment: { horizontal: 'center', vertical: 'center' }\n    };\n    populateSalesData(dataSheet);\n    addDashboardCards(sheet);\n    sheet.cell('G30').value = '.';\n    // Stacked column chart of the internet sales.\n    var stacked = addMonthlyChart(sheet, _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartType.ColumnStacked, 2, 13, 'Data!$A$1:$B$13');\n    stacked.isSeriesInRows = false;\n    stacked.chartTitle = 'Internet Sales Amount';\n    stacked.hasTitle = true;\n    stacked.chartTitleArea.bold = true;\n    stacked.chartTitleArea.size = 16;\n    stacked.hasLegend = true;\n    stacked.legend.position = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.LegendPosition.Bottom;\n    stacked.primaryValueAxis.numberFormat = '$#,###';\n    stacked.primaryValueAxis.hasMajorGridLines = false;\n    stacked.primaryCategoryAxis.hasMajorGridLines = false;\n    stacked.primaryCategoryAxis.majorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.None;\n    stacked.primaryCategoryAxis.minorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.None;\n    stacked.chartArea.fill.type = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartFillType.Solid;\n    stacked.chartArea.fill.foreColor = 'FFFFFF';\n    stacked.chartArea.line.color = 'FFFFFF';\n    stacked.series[0].serieFormat.fill.type = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartFillType.Solid;\n    stacked.series[0].serieFormat.fill.foreColor = '4472C4';\n    stacked.series[0].serieFormat.line.color = '4472C4';\n    // Line chart comparing internet and reseller sales.\n    var comparison = addMonthlyChart(sheet, _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartType.Line, 20, 32, 'Data!$A$1:$C$13');\n    comparison.isSeriesInRows = false;\n    comparison.chartTitle = 'Internet Sales vs Reseller Sales';\n    comparison.hasTitle = true;\n    comparison.chartTitleArea.bold = true;\n    comparison.chartTitleArea.size = 11;\n    comparison.chartTitleArea.color = '666666';\n    comparison.hasLegend = true;\n    comparison.legend.position = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.LegendPosition.Bottom;\n    comparison.legend.textArea.size = 9;\n    comparison.legend.textArea.color = '666666';\n    comparison.primaryValueAxis.numberFormat = '$#,###';\n    comparison.primaryValueAxis.hasMajorGridLines = false;\n    comparison.primaryCategoryAxis.hasMajorGridLines = false;\n    comparison.primaryCategoryAxis.majorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.None;\n    comparison.primaryCategoryAxis.minorTickMark = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.TickMarkType.None;\n    comparison.chartArea.fill.type = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.ChartFillType.Solid;\n    comparison.chartArea.fill.foreColor = 'FFFFFF';\n    comparison.chartArea.line.color = 'FFFFFF';\n    var comparisonColors = ['4472C4', 'ED7D31'];\n    comparison.series.forEach(function (series, index) {\n        series.serieFormat.line.color = comparisonColors[index];\n    });\n    return workbook;\n}\nfunction generateYearlySales() {\n    return __awaiter(this, void 0, void 0, function () {\n        var bytes;\n        return __generator(this, function (_a) {\n            switch (_a.label) {\n                case 0: return [4 /*yield*/, createYearlySalesWorkbook().save()];\n                case 1:\n                    bytes = _a.sent();\n                    downloadBytes(bytes, 'YearlySales.xlsx');\n                    return [2 /*return*/];\n            }\n        });\n    });\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"YearlySalesXlsIO\",\n    setup: function () {\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo(\"#yearlysalesbtn\");\n            btn.element.onclick = function () {\n                var errorMessage = document.getElementById(\"yearlysales-error\");\n                if (errorMessage) {\n                    errorMessage.style.display = \"none\";\n                    errorMessage.textContent = \"\";\n                }\n                generateYearlySales().catch(function (error) {\n                    if (errorMessage) {\n                        errorMessage.textContent = error instanceof Error ? error.message : \"Unable to generate the Excel workbook.\";\n                        errorMessage.style.display = \"inline\";\n                    }\n                    console.error(\"Yearly Sales Excel sample failed\", error);\n                });\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/yearly-sales/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/yearly-sales/App.vue?vue&type=template&id=86d57e72&ts=true"
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/yearly-sales/App.vue?vue&type=template&id=86d57e72&ts=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n            class: \"control-section\",\n            style: { \"height\": \"calc(100vh - 250px)\" }\n        }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n                class: \"tablediv\",\n                style: { \"font-size\": \"14px\" }\n            }, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"rowdiv\" }, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"celldiv\" }, [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"table\", { width: \"100%\" }, [\n                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tbody\", null, [\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", null, \" Generate a yearly sales dashboard with summary cards, monthly data, and stacked-column and line charts. \")\n                                ]),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", { align: \"left\" }, [\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"br\"),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", {\n                                            type: \"submit\",\n                                            id: \"yearlysalesbtn\",\n                                            class: \"e-btn\",\n                                            value: \"Generate Excel\",\n                                            style: { \"width\": \"150px\", \"text-transform\": \"capitalize\" }\n                                        }),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", {\n                                            id: \"yearlysales-error\",\n                                            role: \"alert\",\n                                            style: { \"display\": \"none\", \"color\": \"#a4262c\", \"margin-left\": \"12px\" }\n                                        })\n                                    ])\n                                ])\n                            ])\n                        ])\n                    ])\n                ])\n            ])\n        ], -1 /* HOISTED */),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"action-description\" }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \"This sample creates a yearly sales dashboard and monthly sales report workbook.\")\n        ], -1 /* HOISTED */),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"description\" }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \"The Sales Report sheet includes four KPI cards, a stacked-column chart, and an Internet versus Reseller sales line chart. The Data sheet contains monthly sales, unit prices, customer counts, totals, and growth calculations.\")\n        ], -1 /* HOISTED */)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/yearly-sales/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/excel/yearly-sales/App.vue"
/*!********************************************!*\
  !*** ./Samples/excel/yearly-sales/App.vue ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_86d57e72_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=86d57e72&ts=true */ \"./Samples/excel/yearly-sales/App.vue?vue&type=template&id=86d57e72&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/excel/yearly-sales/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_86d57e72_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/excel/yearly-sales/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/yearly-sales/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/yearly-sales/App.vue?vue&type=script&lang=ts"
/*!********************************************************************!*\
  !*** ./Samples/excel/yearly-sales/App.vue?vue&type=script&lang=ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/yearly-sales/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/yearly-sales/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/yearly-sales/App.vue?vue&type=template&id=86d57e72&ts=true"
/*!**********************************************************************************!*\
  !*** ./Samples/excel/yearly-sales/App.vue?vue&type=template&id=86d57e72&ts=true ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_86d57e72_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_86d57e72_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=86d57e72&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/yearly-sales/App.vue?vue&type=template&id=86d57e72&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/yearly-sales/App.vue?\n}");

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
/******/ 			"excel/yearly-sales/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/excel/yearly-sales/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;