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

/***/ "./Samples/word/create-equation/main.js"
/*!**********************************************!*\
  !*** ./Samples/word/create-equation/main.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/word/create-equation/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/create-equation/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/create-equation/App.vue?vue&type=script&lang=ts"
/*!*********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/create-equation/App.vue?vue&type=script&lang=ts ***!
  \*********************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-docx */ \"./node_modules/@syncfusion/ej2-docx/index.js\");\n/* harmony import */ var _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @syncfusion/ej2-office-common */ \"./node_modules/@syncfusion/ej2-office-common/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n\nfunction generate() {\n    return __awaiter(this, void 0, void 0, function () {\n        var doc, section, paragraph, textRange;\n        return __generator(this, function (_a) {\n            doc = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.WordDocument.create();\n            section = doc.lastSection;\n            paragraph = section.body.appendParagraph();\n            textRange = paragraph.appendText('Mathematical equations');\n            textRange.characterFormat.fontSize = 28;\n            paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n            paragraph.paragraphFormat.afterSpacing = 12;\n            paragraph = addParagraph(section, 'This is an expansion of the sum (1+X) to the power of n.');\n            createSumToThePowerOfN(doc, paragraph);\n            paragraph = addParagraph(section, 'This is a Fourier series for the function of period 2L');\n            createFourierSeries(doc, paragraph);\n            paragraph = addParagraph(section, 'This is an expansion of triple scalar product');\n            createTripleScalarProduct(doc, paragraph);\n            paragraph = addParagraph(section, 'This is an expansion of gamma function');\n            createGammaFunction(doc, paragraph);\n            paragraph = addParagraph(section, 'This is an expansion of vector relation');\n            createVectorRelation(doc, paragraph);\n            doc.save('MathematicalEquations.docx');\n            return [2 /*return*/];\n        });\n    });\n}\n/** Adds descriptive text and returns a new paragraph for an equation. */\nfunction addParagraph(section, text) {\n    var description = section.body.appendParagraph();\n    description.appendText(text);\n    description.paragraphFormat.afterSpacing = 12;\n    description.paragraphFormat.beforeSpacing = 12;\n    var equationParagraph = section.body.appendParagraph();\n    equationParagraph.paragraphFormat.afterSpacing = 12;\n    return equationParagraph;\n}\n/** Adds a native TextRange to an Office Math equation. */\nfunction addMathText(document, officeMath, text) {\n    var runElement = officeMath.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.RunElement);\n    var run = new _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TextRange(document);\n    runElement.item = run;\n    run.text = text;\n    return runElement;\n}\n/** Adds a subscript or superscript function. */\nfunction addMathScript(officeMath, scriptType) {\n    var script = officeMath.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.SubSuperscript);\n    script.scriptType = scriptType;\n    return script;\n}\n/** Adds an accent equation. */\nfunction addMathAccent(document, officeMath, accentCharacter, text) {\n    var accent = officeMath.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Accent);\n    accent.accentCharacter = accentCharacter;\n    addMathText(document, accent.equation, text);\n}\n/** Creates an expansion of the sum (1 + x) to the power of n. */\nfunction createSumToThePowerOfN(document, paragraph) {\n    var math = paragraph.appendMath();\n    var officeMath = math.mathParagraph.maths.add();\n    var script = addMathScript(officeMath, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Superscript);\n    var delimiter = script.equation.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Delimiter);\n    officeMath = delimiter.equations.add();\n    addMathText(document, officeMath, '1+x');\n    addMathText(document, script.script, 'n');\n    officeMath = math.mathParagraph.maths.add();\n    addMathText(document, officeMath, '=1+');\n    var fraction = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Fraction);\n    addMathText(document, fraction.numerator, 'nx');\n    addMathText(document, fraction.denominator, '1!');\n    officeMath = math.mathParagraph.maths.add();\n    addMathText(document, officeMath, '+');\n    fraction = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Fraction);\n    addMathText(document, fraction.numerator, 'n');\n    var numeratorDelimiter = fraction.numerator.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Delimiter);\n    addMathText(document, numeratorDelimiter.equations.add(), 'n-1');\n    script = fraction.numerator.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.SubSuperscript);\n    script.scriptType = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Superscript;\n    addMathText(document, script.equation, 'x');\n    addMathText(document, script.script, '2');\n    addMathText(document, fraction.denominator, '2!');\n    addMathText(document, math.mathParagraph.maths.add(), '+...');\n}\n/** Creates a Fourier series equation. */\nfunction createFourierSeries(document, paragraph) {\n    var math = paragraph.appendMath();\n    var officeMath = math.mathParagraph.maths.add();\n    addMathText(document, officeMath, 'f');\n    var delimiter = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Delimiter);\n    addMathText(document, delimiter.equations.add(), 'x');\n    addMathText(document, math.mathParagraph.maths.add(), '=');\n    var script = addMathScript(math.mathParagraph.maths.add(), _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Subscript);\n    addMathText(document, script.equation, 'a');\n    addMathText(document, script.script, '0');\n    addMathText(document, math.mathParagraph.maths.add(), '+');\n    var nArray = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.NArray);\n    nArray.nArrayCharacter = '∑';\n    nArray.hasGrow = true;\n    addMathText(document, nArray.subscript, 'n=1');\n    addMathText(document, nArray.superscript, '∞');\n    delimiter = nArray.equation.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Delimiter);\n    officeMath = delimiter.equations.add();\n    script = addMathScript(officeMath, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Subscript);\n    addMathText(document, script.equation, 'a');\n    addMathText(document, script.script, 'n');\n    var mathFunction = officeMath.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Function);\n    var run = addMathText(document, mathFunction.functionName, 'cos');\n    run.mathFormat.style = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathStyleType.Regular;\n    var fraction = mathFunction.equation.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Fraction);\n    addMathText(document, fraction.numerator, 'nπx');\n    addMathText(document, fraction.denominator, 'L');\n    addMathText(document, officeMath, '+');\n    script = addMathScript(officeMath, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Subscript);\n    addMathText(document, script.equation, 'b');\n    addMathText(document, script.script, 'n');\n    mathFunction = officeMath.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Function);\n    run = addMathText(document, mathFunction.functionName, 'sin');\n    run.mathFormat.style = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathStyleType.Regular;\n    fraction = mathFunction.equation.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Fraction);\n    addMathText(document, fraction.numerator, 'nπx');\n    addMathText(document, fraction.denominator, 'L');\n}\n/** Creates an expansion of the triple scalar product. */\nfunction createTripleScalarProduct(document, paragraph) {\n    var math = paragraph.appendMath();\n    var officeMath = math.mathParagraph.maths.add();\n    var run = addMathText(document, officeMath, 'A·B×C');\n    run.mathFormat.style = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathStyleType.Bold;\n    run = addMathText(document, officeMath, '=');\n    run.mathFormat.style = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathStyleType.Bold;\n    run = addMathText(document, officeMath, 'A×B·C');\n    run.mathFormat.style = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathStyleType.Bold;\n    addMathText(document, officeMath, '=');\n    var delimiter = officeMath.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Delimiter);\n    delimiter.beginCharacter = '|';\n    delimiter.endCharacter = '|';\n    officeMath = delimiter.equations.add();\n    var matrix = officeMath.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Matrix);\n    matrix.columns.add();\n    matrix.columns.add();\n    matrix.columns.add();\n    addMatrixRowValues(document, matrix.rows.add(), 'A');\n    addMatrixRowValues(document, matrix.rows.add(), 'B');\n    addMatrixRowValues(document, matrix.rows.add(), 'C');\n}\n/** Creates a vector relation equation. */\nfunction createVectorRelation(document, paragraph) {\n    var math = paragraph.appendMath();\n    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'A');\n    addMathText(document, math.mathParagraph.maths.add(), '·');\n    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'B');\n    addMathText(document, math.mathParagraph.maths.add(), '×');\n    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'C');\n    addMathText(document, math.mathParagraph.maths.add(), '=');\n    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'A');\n    addMathText(document, math.mathParagraph.maths.add(), '×');\n    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'B');\n    addMathText(document, math.mathParagraph.maths.add(), '·');\n    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'C');\n}\n/** Creates an expansion of the gamma function. */\nfunction createGammaFunction(document, paragraph) {\n    var math = paragraph.appendMath();\n    var run = addMathText(document, math.mathParagraph.maths.add(), 'Γ');\n    run.mathFormat.style = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathStyleType.Regular;\n    var delimiter = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Delimiter);\n    addMathText(document, delimiter.equations.add(), 'z');\n    addMathText(document, math.mathParagraph.maths.add(), '=');\n    var nArray = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.NArray);\n    nArray.nArrayCharacter = '∫';\n    addMathText(document, nArray.subscript, '0');\n    addMathText(document, nArray.superscript, '∞');\n    var script = addMathScript(nArray.equation, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Superscript);\n    addMathText(document, script.equation, 't');\n    addMathText(document, script.script, 'z-1');\n    script = addMathScript(nArray.equation, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Superscript);\n    addMathText(document, script.equation, 'e');\n    addMathText(document, script.script, '-t');\n    addMathText(document, nArray.equation, 'dt');\n    addMathText(document, math.mathParagraph.maths.add(), '=');\n    var fraction = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Fraction);\n    script = addMathScript(fraction.numerator, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Superscript);\n    addMathText(document, script.equation, 'e');\n    addMathText(document, script.script, '-γz');\n    addMathText(document, fraction.denominator, 'z');\n    nArray = math.mathParagraph.maths\n        .add()\n        .functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.NArray);\n    nArray.nArrayCharacter = '∏';\n    addMathText(document, nArray.subscript, 'k=1');\n    addMathText(document, nArray.superscript, '∞');\n    script = addMathScript(nArray.equation, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Superscript);\n    delimiter = script.equation.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Delimiter);\n    var argument = delimiter.equations.add();\n    addMathText(document, argument, '1+');\n    var productFraction = argument.functions.add(_syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathFunctionType.Fraction);\n    addMathText(document, productFraction.numerator, 'z');\n    addMathText(document, productFraction.denominator, 'k');\n    addMathText(document, script.script, '-1');\n    script = addMathScript(nArray.equation, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Superscript);\n    addMathText(document, script.equation, 'e');\n    addMathText(document, script.script, 'z/k');\n    addMathText(document, math.mathParagraph.maths.add(), ',');\n    run = addMathText(document, math.mathParagraph.maths.add(), '  ');\n    run.mathFormat.style = _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathStyleType.Regular;\n    addMathText(document, math.mathParagraph.maths.add(), 'γ');\n    addMathText(document, math.mathParagraph.maths.add(), '≈0.577216');\n}\n/** Adds subscript values to one row of the triple-product matrix. */\nfunction addMatrixRowValues(document, row, text) {\n    var subscripts = ['x', 'y', 'z'];\n    for (var index = 0; index < 3; index++) {\n        var cell = row.arguments.getItem(index);\n        var script = addMathScript(cell, _syncfusion_ej2_office_common__WEBPACK_IMPORTED_MODULE_3__.MathScriptType.Subscript);\n        addMathText(document, script.equation, text);\n        addMathText(document, script.script, subscripts[index]);\n    }\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"WordCreateEquation\",\n    setup: function () {\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            button.appendTo(\"#wordCreateEquationBtn\");\n            button.element.onclick = function () {\n                generate()\n                    .catch(function (err) { console.error('Generate DOCX failed:', err); });\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/create-equation/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/create-equation/App.vue?vue&type=template&id=381e0e5e&ts=true"
/*!*********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/create-equation/App.vue?vue&type=template&id=381e0e5e&ts=true ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tbody><tr><td> Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"wordCreateEquationBtn\\\" type=\\\"button\\\" class=\\\"e-btn\\\" value=\\\"Generate Document\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></tbody></table></div></div></div></div><div id=\\\"action-description\\\"><p>This sample demonstrates how to create a Word document with mathematical equations using Syncfusion JavaScript Word Library.</p></div><div id=\\\"description\\\"><p>This sample creates a Word document containing mathematical equations such as a binomial expansion, a Fourier series, a triple scalar product, the gamma function and a vector relation, built with fractions, scripts, n-ary operators, delimiters, matrices and accents using the Syncfusion JavaScript Word Library.</p><p><strong>Key Features</strong></p><ul><li><strong>Equation building blocks</strong> — fractions, sub/superscripts, n-ary operators, delimiters, matrices and accents.</li><li><strong>Math formatting</strong> — apply regular or bold math styles to runs.</li><li><strong>Native equations</strong> — appended with <code>paragraph.appendMath</code>.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-mathematical-equation\\\">Working with Mathematical Equation</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/create-equation/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/word/create-equation/App.vue"
/*!**********************************************!*\
  !*** ./Samples/word/create-equation/App.vue ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_381e0e5e_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=381e0e5e&ts=true */ \"./Samples/word/create-equation/App.vue?vue&type=template&id=381e0e5e&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/word/create-equation/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_381e0e5e_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/word/create-equation/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/create-equation/App.vue?\n}");

/***/ },

/***/ "./Samples/word/create-equation/App.vue?vue&type=script&lang=ts"
/*!**********************************************************************!*\
  !*** ./Samples/word/create-equation/App.vue?vue&type=script&lang=ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/create-equation/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/create-equation/App.vue?\n}");

/***/ },

/***/ "./Samples/word/create-equation/App.vue?vue&type=template&id=381e0e5e&ts=true"
/*!************************************************************************************!*\
  !*** ./Samples/word/create-equation/App.vue?vue&type=template&id=381e0e5e&ts=true ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_381e0e5e_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_381e0e5e_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=381e0e5e&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/create-equation/App.vue?vue&type=template&id=381e0e5e&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/create-equation/App.vue?\n}");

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
/******/ 			"word/create-equation/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/word/create-equation/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;