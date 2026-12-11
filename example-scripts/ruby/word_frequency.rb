#!/usr/bin/env ruby
# word_frequency.rb
# Counts how often each word appears in a text and prints the top results.
#
# Usage:
#   ruby word_frequency.rb                  # analyze the built-in sample text
#   ruby word_frequency.rb poem.txt         # analyze a file
#   ruby word_frequency.rb poem.txt 5       # show the top 5 words

TOP_DEFAULT = 10

SAMPLE_TEXT = <<~TEXT
  It was the best of times, it was the worst of times,
  it was the age of wisdom, it was the age of foolishness,
  it was the epoch of belief, it was the epoch of incredulity,
  it was the season of Light, it was the season of Darkness.
TEXT

def word_frequencies(text)
  text.downcase.scan(/[a-z']+/).tally
end

def print_report(frequencies, limit)
  puts "Total unique words: #{frequencies.size}"
  puts "Top #{limit} words:"
  frequencies.sort_by { |word, count| [-count, word] }
             .first(limit)
             .each_with_index do |(word, count), index|
    puts format('%2d. %-15s %d', index + 1, word, count)
  end
end

if __FILE__ == $PROGRAM_NAME
  source_path = ARGV[0]
  limit = (ARGV[1] || TOP_DEFAULT).to_i

  text = source_path ? File.read(source_path) : SAMPLE_TEXT
  print_report(word_frequencies(text), limit)
end
