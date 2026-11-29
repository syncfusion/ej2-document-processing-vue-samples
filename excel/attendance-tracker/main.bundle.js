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

/***/ "./Samples/excel/attendance-tracker/main.js"
/*!**************************************************!*\
  !*** ./Samples/excel/attendance-tracker/main.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/excel/attendance-tracker/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/attendance-tracker/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/attendance-tracker/App.vue?vue&type=script&lang=ts"
/*!*************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/attendance-tracker/App.vue?vue&type=script&lang=ts ***!
  \*************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-xlsx */ \"./node_modules/@syncfusion/ej2-xlsx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\nfunction solidFill(rgb) {\n    return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };\n}\nvar XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';\nfunction downloadBytes(bytes, fileName) {\n    var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });\n    var link = document.createElement('a');\n    link.href = URL.createObjectURL(blob);\n    link.download = fileName;\n    document.body.appendChild(link);\n    link.click();\n    document.body.removeChild(link);\n    URL.revokeObjectURL(link.href);\n}\nfunction columnName(column) {\n    var name = '';\n    while (column > 0) {\n        var remainder = (column - 1) % 26;\n        name = String.fromCharCode(65 + remainder) + name;\n        column = Math.floor((column - 1) / 26);\n    }\n    return name;\n}\nvar ATTENDANCE_EMPLOYEES = [\n    'Maria Anders', 'Ana Trujillo', 'Antonio Moreno', 'Thomas Hardy', 'Christina Berglund',\n    'Hanna Moos', 'Frederique Citeaux', 'Martin Sommer', 'Laurence Lebihan', 'Elizabeth Lincoln',\n    'Victoria Ashworth', 'Patricio Simpson', 'Francisco Chang', 'Yang Wang', 'Pedro Afonso',\n    'Elizabeth Brown', 'Steve Rogers', 'Ann Devon', 'Philip Cramer', 'Daniel Tonini',\n    'Annette Roulet', 'John Smith', 'Maria Larsson', 'Howard Stark', 'Peter Franken',\n    'Aria Cruz', 'Philip Gary', 'Fran Willamson', 'Howard Snyde', 'Mario Pontes'\n];\nvar ATTENDANCE_SUPERVISORS = ['Mary Saveley', 'Liz Nixon', 'Liu Wong', 'Michael Holz'];\nvar WEEKDAY_STATUSES = ['P', 'L', 'P', 'A', 'P'];\nvar STATUS_FORMATS = [\n    { status: 'L', color: 'FDA75C' },\n    { status: 'A', color: 'FF697C' },\n    { status: 'P', color: '43E979' },\n    { status: 'WE', color: 'F0F0F0' }\n];\nfunction attendanceBorder(color) {\n    var edge = { style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Thin, color: { rgb: color } };\n    return { left: edge, right: edge, top: edge, bottom: edge };\n}\nfunction generateAttendanceTracker() {\n    return __awaiter(this, void 0, void 0, function () {\n        var today, year, month, daysInMonth, firstDayColumn, lastColumn, lastDayColumnName, lastEmployeeRow, randomItem, workbook, sheet, headers, day, attendanceRange, validation, _i, STATUS_FORMATS_1, statusFormat, rule, dataBarColors, column, rule, column, row, _loop_1, row, column, _a;\n        return __generator(this, function (_b) {\n            switch (_b.label) {\n                case 0:\n                    today = new Date();\n                    year = today.getFullYear();\n                    month = today.getMonth();\n                    daysInMonth = new Date(year, month + 1, 0).getDate();\n                    firstDayColumn = 8;\n                    lastColumn = 7 + daysInMonth;\n                    lastDayColumnName = columnName(lastColumn);\n                    lastEmployeeRow = ATTENDANCE_EMPLOYEES.length + 1;\n                    randomItem = function (items) { return items[Math.floor(Math.random() * items.length)]; };\n                    workbook = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.Workbook.create();\n                    sheet = workbook.activeSheet;\n                    sheet.isGridLinesVisible = false;\n                    sheet.name = \"\".concat(today.toLocaleString('en-US', { month: 'short' }), \"-\").concat(year);\n                    headers = ['Employee Name', 'Supervisor', 'Present Count', 'Leave Count', 'Absent Count', 'Unplanned %', 'Planned %'];\n                    headers.forEach(function (header, index) {\n                        sheet.cell(1, index + 1).value = header;\n                    });\n                    for (day = 1; day <= daysInMonth; day++) {\n                        sheet.cell(1, firstDayColumn + day - 1).value = day;\n                    }\n                    ATTENDANCE_EMPLOYEES.forEach(function (employee, index) {\n                        var row = index + 2;\n                        sheet.cell(row, 1).value = employee;\n                        sheet.cell(row, 2).value = randomItem(ATTENDANCE_SUPERVISORS);\n                        for (var day = 1; day <= daysInMonth; day++) {\n                            var weekday = new Date(year, month, day).getDay();\n                            sheet.cell(row, firstDayColumn + day - 1).value = weekday === 0 || weekday === 6 ? 'WE' : randomItem(WEEKDAY_STATUSES);\n                        }\n                        var dayRange = \"H\".concat(row, \":\").concat(lastDayColumnName).concat(row);\n                        sheet.cell(row, 3).formula = \"=COUNTIF(\".concat(dayRange, \",\\\"P\\\")\");\n                        sheet.cell(row, 4).formula = \"=COUNTIF(\".concat(dayRange, \",\\\"L\\\")\");\n                        sheet.cell(row, 5).formula = \"=COUNTIF(\".concat(dayRange, \",\\\"A\\\")\");\n                        sheet.cell(row, 6).formula = \"=IFERROR(E\".concat(row, \"/(C\").concat(row, \"+D\").concat(row, \"+E\").concat(row, \"),0)\");\n                        sheet.cell(row, 7).formula = \"=IFERROR(D\".concat(row, \"/(C\").concat(row, \"+D\").concat(row, \"+E\").concat(row, \"),0)\");\n                    });\n                    attendanceRange = \"H2:\".concat(lastDayColumnName).concat(lastEmployeeRow);\n                    validation = sheet.dataValidations.add(attendanceRange);\n                    validation.type = 'list';\n                    validation.firstFormula = '\"P,A,L,WE\"';\n                    validation.showListDropdown = true;\n                    for (_i = 0, STATUS_FORMATS_1 = STATUS_FORMATS; _i < STATUS_FORMATS_1.length; _i++) {\n                        statusFormat = STATUS_FORMATS_1[_i];\n                        rule = sheet.conditionalFormats.add(attendanceRange);\n                        rule.type = 'cellIs';\n                        rule.operator = 'equal';\n                        rule.firstFormula = \"\\\"\".concat(statusFormat.status, \"\\\"\");\n                        rule.format = { fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: statusFormat.color } } };\n                    }\n                    dataBarColors = ['3DF28E', 'F24717', 'FF0A45', '8E8E8E', '3888FE'];\n                    for (column = 3; column <= 7; column++) {\n                        rule = sheet.conditionalFormats.add(\"\".concat(columnName(column), \"2:\").concat(columnName(column)).concat(lastEmployeeRow));\n                        rule.type = 'dataBar';\n                        if (rule.dataBar) {\n                            rule.dataBar.barColor = { rgb: dataBarColors[column - 3] };\n                        }\n                    }\n                    for (column = 1; column <= lastColumn; column++) {\n                        sheet.setColumnWidth(column, column <= 2 ? 20 : column <= 7 ? 16 : 4);\n                    }\n                    sheet.setRowHeight(1, 24);\n                    for (row = 2; row <= lastEmployeeRow; row++) {\n                        sheet.setRowHeight(row, 20);\n                    }\n                    _loop_1 = function (row) {\n                        var _loop_2 = function (column) {\n                            var statusFormat = column >= firstDayColumn\n                                ? STATUS_FORMATS.find(function (item) { return item.status === sheet.cell(row, column).value; })\n                                : undefined;\n                            sheet.cell(row, column).style = {\n                                font: { bold: true, color: { rgb: '404040' }, size: 12 },\n                                fill: solidFill(statusFormat ? statusFormat.color : 'FFFFFF'),\n                                border: column <= 7 ? attendanceBorder('BFBFBF') : attendanceBorder('FFFFFF'),\n                                alignment: { horizontal: column <= 2 ? 'left' : 'center', vertical: 'center', indent: column <= 2 ? 1 : 0 }\n                            };\n                        };\n                        for (var column = 1; column <= lastColumn; column++) {\n                            _loop_2(column);\n                        }\n                        sheet.cell(row, 6).numberFormat = '0.00 %';\n                        sheet.cell(row, 7).numberFormat = '0.00 %';\n                    };\n                    // Styles are applied last so they sit on top of the values and formulas.\n                    for (row = 2; row <= lastEmployeeRow; row++) {\n                        _loop_1(row);\n                    }\n                    for (column = 1; column <= lastColumn; column++) {\n                        sheet.cell(1, column).style = {\n                            font: { bold: true, color: { rgb: 'FFFFFF' }, size: 12 },\n                            fill: solidFill('3A3838'),\n                            border: attendanceBorder('BFBFBF'),\n                            alignment: { horizontal: column <= 7 ? 'left' : 'center', vertical: 'center', indent: column <= 7 ? 1 : 0 }\n                        };\n                    }\n                    _a = downloadBytes;\n                    return [4 /*yield*/, workbook.save()];\n                case 1:\n                    _a.apply(void 0, [_b.sent(), 'AttendanceTracker.xlsx']);\n                    return [2 /*return*/];\n            }\n        });\n    });\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"AttendanceTrackerXlsIO\",\n    setup: function () {\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo(\"#attendancetrackerbtn\");\n            btn.element.onclick = function () {\n                var errorMessage = document.getElementById(\"attendancetracker-error\");\n                if (errorMessage) {\n                    errorMessage.style.display = \"none\";\n                    errorMessage.textContent = \"\";\n                }\n                generateAttendanceTracker().catch(function (error) {\n                    if (errorMessage) {\n                        errorMessage.textContent = error instanceof Error ? error.message : \"Unable to generate the Excel workbook.\";\n                        errorMessage.style.display = \"inline\";\n                    }\n                    console.error(\"Attendance Tracker Excel sample failed\", error);\n                });\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/attendance-tracker/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/attendance-tracker/App.vue?vue&type=template&id=f58c69dc&ts=true"
/*!*************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/attendance-tracker/App.vue?vue&type=template&id=f58c69dc&ts=true ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n            class: \"control-section\",\n            style: { \"height\": \"calc(100vh - 250px)\" }\n        }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n                class: \"tablediv\",\n                style: { \"font-size\": \"14px\" }\n            }, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"rowdiv\" }, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"celldiv\" }, [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"table\", { width: \"100%\" }, [\n                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tbody\", null, [\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", null, \" Generate a monthly attendance tracker with employee summaries, daily attendance statuses, data validation, and conditional formatting. Microsoft Excel or an equivalent application is required to view the generated workbook. \")\n                                ]),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", { align: \"left\" }, [\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"br\"),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", {\n                                            type: \"submit\",\n                                            id: \"attendancetrackerbtn\",\n                                            class: \"e-btn\",\n                                            value: \"Create Document\",\n                                            style: { \"width\": \"160px\", \"text-transform\": \"capitalize\" }\n                                        }),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", {\n                                            id: \"attendancetracker-error\",\n                                            role: \"alert\",\n                                            style: { \"display\": \"none\", \"color\": \"#a4262c\", \"margin-left\": \"12px\" }\n                                        })\n                                    ])\n                                ])\n                            ])\n                        ])\n                    ])\n                ])\n            ])\n        ], -1 /* HOISTED */),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"action-description\\\"><p>This sample creates an attendance tracker for the current month using the Vue Excel Library.</p></div><div id=\\\"description\\\"><p>The worksheet lists employees and supervisors alongside daily attendance statuses. It calculates present, leave, and absent counts and displays unplanned and planned leave percentages.</p><p><strong>Key Features</strong></p><ul><li>Highlight present, absent, leave, and weekend statuses with conditional formatting.</li><li>Use a dropdown list to validate daily attendance entries.</li><li>Calculate attendance summaries with Excel formulas.</li><li>Visualize counts and percentages with data bars.</li><li>Generate a date column for each day of the current month.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/excel/excel-library/javascript/conditional-formatting\\\">Conditional Formatting</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/excel/excel-library/javascript/data-validation\\\">Data Validation</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/excel/excel-library/javascript/formulas\\\">Formulas</a></li></ul></div>\", 2)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/attendance-tracker/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/excel/attendance-tracker/App.vue"
/*!**************************************************!*\
  !*** ./Samples/excel/attendance-tracker/App.vue ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_f58c69dc_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=f58c69dc&ts=true */ \"./Samples/excel/attendance-tracker/App.vue?vue&type=template&id=f58c69dc&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/excel/attendance-tracker/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_f58c69dc_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/excel/attendance-tracker/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/attendance-tracker/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/attendance-tracker/App.vue?vue&type=script&lang=ts"
/*!**************************************************************************!*\
  !*** ./Samples/excel/attendance-tracker/App.vue?vue&type=script&lang=ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/attendance-tracker/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/attendance-tracker/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/attendance-tracker/App.vue?vue&type=template&id=f58c69dc&ts=true"
/*!****************************************************************************************!*\
  !*** ./Samples/excel/attendance-tracker/App.vue?vue&type=template&id=f58c69dc&ts=true ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_f58c69dc_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_f58c69dc_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=f58c69dc&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/attendance-tracker/App.vue?vue&type=template&id=f58c69dc&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/attendance-tracker/App.vue?\n}");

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
/******/ 			"excel/attendance-tracker/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/excel/attendance-tracker/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;