/**
 * @file Tree-sitter grammar for Pharo Smalltalk in Tonel files, used by Exercism's representer
 * @author Exercism
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const IDENTIFIER = /[A-Za-z_][A-Za-z0-9_]*/;
const BINARY_OPERATOR = /[-+*\/\\~<>=@,%|&?!]+/;

module.exports = grammar({
  name: 'pharo_smalltalk',

  extras: $ => [/\s/, $.comment],

  word: $ => $.identifier,

  supertypes: $ => [$.expression, $.primary],

  rules: {
    source_file: $ => repeat(choice(
      $.class_definition,
      $.method_definition,
    )),

    // Tonel files start with `Class { ... }`, `Trait { ... }` or
    // `Extension { ... }`, written in STON.
    class_definition: $ => seq(
      field('kind', choice('Class', 'Trait', 'Extension')),
      field('body', $.ston_map),
    ),

    // STON (Smalltalk Object Notation): `{ #name : #Foo, #instVars : [ 'a' ] }`
    ston_map: $ => seq('{', commaSep($.ston_pair), optional(','), '}'),

    ston_pair: $ => seq(
      field('key', $._ston_key),
      ':',
      field('value', $._ston_value),
    ),

    _ston_key: $ => choice(
      alias($._ston_symbol, $.symbol),
      $.string,
    ),

    // STON symbols have their own token, so that `#name:` in `{#name: #Foo}`
    // reads as the key `#name` followed by `:`, and `#convert-to-roman` is one
    // symbol.
    _ston_symbol: _ => token(seq('#', choice(
      /[A-Za-z0-9_.\/-]+/,
      /'([^']|'')*'/,
    ))),

    _ston_value: $ => choice(
      alias($._ston_symbol, $.symbol),
      $.string,
      $.number,
      $.true,
      $.false,
      $.nil,
      $.ston_list,
      $.ston_map,
      alias($.identifier, $.ston_reference),
    ),

    ston_list: $ => seq('[', commaSep($._ston_value), optional(','), ']'),

    // { #category : 'accessing' }
    // Foo class >> at: index put: value [ ... ]
    method_definition: $ => seq(
      optional(field('metadata', $.ston_map)),
      field('class', $.identifier),
      optional(field('class_side', 'class')),
      '>>',
      field('selector', $._method_pattern),
      field('body', $.method_body),
    ),

    _method_pattern: $ => choice(
      $.unary_pattern,
      $.binary_pattern,
      $.keyword_pattern,
    ),

    unary_pattern: $ => alias($.identifier, $.unary_selector),

    binary_pattern: $ => seq(
      field('operator', $.binary_operator),
      field('parameter', $.parameter),
    ),

    keyword_pattern: $ => repeat1(seq(
      field('keyword', $.keyword),
      field('parameter', $.parameter),
    )),

    parameter: $ => $.identifier,

    method_body: $ => seq(
      '[',
      repeat(choice($.pragma, $.temporaries)),
      optional($._statements),
      ']',
    ),

    pragma: $ => seq(
      '<',
      choice(
        alias($.identifier, $.unary_selector),
        repeat1(seq($.keyword, $._pragma_argument)),
      ),
      '>',
    ),

    _pragma_argument: $ => choice(
      $.number,
      $.string,
      $.symbol,
      $.character,
      $.literal_array,
      $.byte_array,
      $.true,
      $.false,
      $.nil,
      $.identifier,
    ),

    temporaries: $ => seq('|', repeat($.temporary), '|'),

    temporary: $ => $.identifier,

    _statements: $ => seq(
      repeat('.'),
      $._statement,
      repeat(seq(repeat1('.'), $._statement)),
      repeat('.'),
    ),

    _statement: $ => choice($.expression, $.return),

    return: $ => seq('^', field('value', $.expression)),

    expression: $ => choice(
      $.assignment,
      $.cascade,
      $.keyword_message,
      $._binary_level,
    ),

    assignment: $ => seq(
      field('target', $.identifier),
      ':=',
      field('value', $.expression),
    ),

    // Unary messages bind tighter than binary ones, and binary tighter than
    // keyword ones. `a foo: b + c bar` sends `bar` to `c`, then `+` to `b`,
    // then `foo:` to `a`.
    _unary_level: $ => choice($.unary_message, $.primary),

    _binary_level: $ => choice($.binary_message, $._unary_level),

    unary_message: $ => seq(
      field('receiver', $._unary_level),
      field('selector', alias($.identifier, $.unary_selector)),
    ),

    binary_message: $ => seq(
      field('receiver', $._binary_level),
      field('operator', $.binary_operator),
      field('argument', $._unary_level),
    ),

    keyword_message: $ => seq(
      field('receiver', $._binary_level),
      repeat1($.keyword_argument),
    ),

    keyword_argument: $ => seq(
      field('keyword', $.keyword),
      field('value', $._binary_level),
    ),

    // `Transcript show: 'a'; cr; show: 'b'` sends every message after a `;`
    // to the receiver of the first message.
    cascade: $ => seq(
      field('first', choice($.keyword_message, $.binary_message, $.unary_message)),
      repeat1(seq(';', field('message', $.cascaded_message))),
    ),

    cascaded_message: $ => choice(
      alias($.identifier, $.unary_selector),
      seq($.binary_operator, $._unary_level),
      repeat1($.keyword_argument),
    ),

    primary: $ => choice(
      $.identifier,
      $.self,
      $.super,
      $.this_context,
      $.true,
      $.false,
      $.nil,
      $.number,
      $.string,
      $.symbol,
      $.character,
      $.literal_array,
      $.byte_array,
      $.dynamic_array,
      $.block,
      $.parenthesized_expression,
    ),

    parenthesized_expression: $ => seq('(', $.expression, ')'),

    block: $ => seq(
      '[',
      optional(seq(repeat1($.block_parameter), '|')),
      optional($.temporaries),
      optional($._statements),
      ']',
    ),

    block_parameter: $ => seq(':', $.identifier),

    dynamic_array: $ => seq('{', optional($._statements), '}'),

    literal_array: $ => seq('#(', repeat($._literal_array_element), ')'),

    _literal_array_element: $ => choice(
      $.number,
      $.string,
      $.symbol,
      $.character,
      $.true,
      $.false,
      $.nil,
      $.literal_array,
      $.byte_array,
      alias($._nested_literal_array, $.literal_array),
      alias($.identifier, $.symbol),
      alias($.keyword, $.symbol),
      alias($._keyword_selector, $.symbol),
      alias($.binary_operator, $.symbol),
    ),

    _nested_literal_array: $ => seq('(', repeat($._literal_array_element), ')'),

    _keyword_selector: _ => /[A-Za-z_][A-Za-z0-9_]*:([A-Za-z_][A-Za-z0-9_]*:)+/,

    byte_array: $ => seq('#[', repeat($.number), ']'),

    self: _ => 'self',
    super: _ => 'super',
    this_context: _ => 'thisContext',
    true: _ => 'true',
    false: _ => 'false',
    nil: _ => 'nil',

    identifier: _ => IDENTIFIER,

    keyword: _ => /[A-Za-z_][A-Za-z0-9_]*:/,

    binary_operator: _ => BINARY_OPERATOR,

    // 42, -7, 3.14, 1e10, 2r1010, 16rFF, 1.5s2
    number: _ => token(seq(
      optional('-'),
      choice(
        seq(/\d+r/, optional('-'), /[0-9A-Z]+/, optional(/\.[0-9A-Z]+/)),
        seq(/\d+/, optional(/\.\d+/)),
      ),
      optional(/e-?\d+/),
      optional(/s\d*/),
    )),

    // 'it''s'
    string: _ => token(seq("'", /([^']|'')*/, "'")),

    // #foo, #at:put:, #+, #'hello world'
    symbol: _ => token(seq('#', choice(
      /[A-Za-z_][A-Za-z0-9_:]*/,
      /[-+*\/\\~<>=@,%|&?!]+/,
      /'([^']|'')*'/,
    ))),

    // $a, $', and $ followed by a space
    character: _ => token(seq('$', /[\s\S]/)),

    comment: _ => token(seq('"', /[^"]*/, '"')),
  },
});

/**
 * @param {RuleOrLiteral} rule
 */
function commaSep(rule) {
  return optional(seq(rule, repeat(seq(',', rule))));
}
