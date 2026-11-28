(comment) @comment

(string) @string
(character) @character
(symbol) @string.special.symbol
(number) @number

[
  (true)
  (false)
] @boolean

(nil) @constant.builtin

[
  (self)
  (super)
  (this_context)
] @variable.builtin

(class_definition
  kind: _ @keyword)

(method_definition
  class: (identifier) @type)

(method_definition
  class_side: _ @keyword)

(unary_pattern
  (unary_selector) @function.method)

(binary_pattern
  operator: (binary_operator) @function.method)

(keyword_pattern
  keyword: (keyword) @function.method)

(parameter
  (identifier) @variable.parameter)

(block_parameter
  (identifier) @variable.parameter)

(temporary
  (identifier) @variable)

(unary_message
  selector: (unary_selector) @function.method.call)

(cascaded_message
  (unary_selector) @function.method.call)

(keyword_argument
  keyword: (keyword) @function.method.call)

(pragma
  (unary_selector) @attribute)

(pragma
  (keyword) @attribute)

(ston_pair
  key: (symbol) @property)

((identifier) @type
  (#match? @type "^[A-Z]"))

(identifier) @variable

(binary_operator) @operator

[
  "^"
  ":="
  ">>"
] @operator

[
  "("
  ")"
  "["
  "]"
  "{"
  "}"
  "#("
  "#["
] @punctuation.bracket

[
  "."
  ";"
  ","
  ":"
  "|"
] @punctuation.delimiter
