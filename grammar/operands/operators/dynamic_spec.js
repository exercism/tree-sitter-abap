module.exports = {
  /**
   * Dynamic specification of an operand
   *
   * This basically accounts for most cases where identifiers can be
   * specified dynamically, such as struct-('foo'), struct-(1), dynamic
   * method calls, etc.
   *
   * @see https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENDYNAMIC_COMPONENT_ABEXA.html
   * @seeh ttps://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENOPERANDS_SPECIFYING.html
   */
  dynamic_spec: $ =>
    seq(
      "(",
      // The value is not immediate, so that `(year MOD 4 = 0)` with no blank
      // after the bracket can still parse as a parenthesized expression. The
      // closing bracket has a higher precedence, so that `(name)` stays a
      // dynamic spec in places where a bracketed expression is also allowed.
      field(
        "value",
        choice(
          $.identifier,
          $._contextual_identifier,
          $.component_selection,
          $.field_symbol,
          $.string_literal,
          $.number,
        ),
      ),
      token.immediate(prec(1, ")")),
    ),

  // Same rule but enforced immediately for e.g. dynamic component selection
  _immediate_dynamic_spec: $ =>
    alias($.__immediate_dynamic_spec, $.dynamic_spec),

  __immediate_dynamic_spec: $ =>
    gen.immediateTightParens(
      field(
        "value",
        choice(
          $._immediate_identifier,
          $._chained_identifier,
          $._immediate_string_literal,
          $._immediate_field_symbol,
          $._immediate_number,
        ),
      ),
    ),
};
