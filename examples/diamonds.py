# PyCraft Computer: Diamond Swords
# Demonstrates variables, integer division, and the remainder operator.
# A diamond sword requires two diamonds (and one stick).
# This example assumes enough sticks are available.
# Chat console: enter each command separately without the comment marker.
# /scriptevent py:clear
# /scriptevent py:add diamonds = 64
# /scriptevent py:add cost = 2
# /scriptevent py:add swords = diamonds // cost
# /scriptevent py:add print("Diamond swords:", swords)
# /scriptevent py:add print("Diamonds remaining:", diamonds % cost)
# /scriptevent py:run
# Graphical editor: paste the following as a single line, including the \n sequences.
# diamonds = 64\ncost = 2\nswords = diamonds // cost\nprint("Diamond swords:", swords)\nprint("Diamonds remaining:", diamonds % cost)

diamonds = 64
cost = 2
swords = diamonds // cost
print("Diamond swords:", swords)
print("Diamonds remaining:", diamonds % cost)
