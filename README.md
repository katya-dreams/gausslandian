# Gausslandian
Gausslandian Translator for the game Stip

## How To Use

Hosted at https://katya-dreams.github.io/gausslandian/ 

To translate from English to Gausslandian: Enter your English text and click the 'English to Gausslandian' button. 
There are no restrictions on text length/structure.

To translate from Gausslandian to English: Enter your Gausslandian text and click the 'Gausslandian to English' button.
Currently, this only supports single-word translations.
Each line returns the possible character options for each character of the Gausslandian word. Read top to bottom and pick out the letters from each group that make the most sense, until I can make display this in a more readable way/add word guessing.

## Status
Development in-progress, mostly functional

MVP TODO:

Rules checks:
- Is a hyphenated word treated as two words? What happens with the -?

Eng to Gauss:
- Verify extended ascii mapping for accented characters


Target TODO:
- Support translating multiple Gaussian words at the same time
- Larger input box
- Add instructions/info on live page
- Detect invalid Gausslandian syntax
- Display output of Gauss->English word options more readably (ex, multiple ways to break up 1-2 letter character chunks into words)
- Misc code efficiency improvements


Stretch Goal TODO:
- Ranking system for most likely Gauss->English translations
- Fancy UI, more QOL improvements
- Automated tests


# How Does Gausslandian language work? (WIP - NOT ACCURATE YET)

## Gausslandian Character Conversion

The Gausslandian language contains 16 characters, with a repeated space character:
[ '-', '+', '=', '/', ' ', '1', '2', '4', '5', '6', '7', '8', '9', ' ', 'x', '!' ]

To determine which English characters translate to which Gausslandian characters, use the decimal ASCII code of the English character, modulo 16 (the number of Gausslandian characters). This is the base index of the character in the Gausslandian alphabet.

EX: A = 65
65 MOD 16 = 1
'+' is the 1st Gausslandian character (0-indexed), so A translates to +.

When combining characters into words, the characters are further shifted forward based on their index in the word.

EX: 'AT'
1. A is the first character, at index 0 in our word. Its Gausslandian index is 1, as shown above. 1+0 = 1, so it stays transcribed as '+'.
2. T is the second character, at index 1 in our word. Its Gausslandian index is 4. 4+1 = 5, so instead of ' ' (the Gauss character at index 4), it is transcribed as '1' (the Gauss character at index 4+1)
So, AT => '+1'

Upper and Lowercase letters have the same Gausslandian index, so translation does not differ with different capitalization.

### Character Conversion Exceptions

This translator only supports ascii characters 32-126. Other ascii characters have not appeared in the game, to be able to verify their translation. (TODO: Add accented E)

Periods, spaces, and dashes are not converted to Gausslandian characters. (This makes it ambiguous to tell if a space is pre-existing or translated, though...)
Example: "Hello World." => "(52x!/)- (4- !5) ."

When the first letter of a word is one of the two space characters, the letter is replaced with the next letter in the Gausslandian character set.
Example: 'WORD' => ' ORD' => 'WORD'. (TODO REAL EXAMPLE)

When a word ends with a space character, the space is replaced with a '-', unless the space is the last character in a 5-character parenthesis group or the last word in a sentence.
Examples: 
"CAR" -> "/= " -> "/=-"
"PILLARS." -> "(-7x!1) = ."
"SLEEP" -> "(/ 45 )"

## Gausslandian Syntax

### Special characters

Special characters like commas and exclamation points are treated as part of the word they are attached to, and translated to their Gausslandian equivalent.

EX: (add example)

### Parentheses

Gausslandian words are split into 5-character groups. Each 5-character group is wrapped in parentheses.

For example:
"Jonas" => "(7-- 4)"
"Market" => "(x= x6) 1"

If a word has exactly 5 characters:
1. If it is a stand-alone word or a word at the end of a sentence: It stays as-translated above.
2. If there are other words following this word in a sentence: Append a '-' directly after the closing parenthesis.