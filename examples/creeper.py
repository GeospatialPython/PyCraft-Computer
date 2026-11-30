# PyCraft Computer: Creeper Countdown
# Demonstrates a for loop, indentation, and a descending range.
# Chat console: enter each command separately without the comment marker.
# /scriptevent py:exec for i in range(5, 0, -1): print("Creeper exploding in", i)
# /scriptevent py:exec print("BOOM!")
# The chat version uses separate commands because py:add may strip indentation.
# Graphical editor: paste the following as a single line, including the \n sequences.
# for i in range(5, 0, -1):\n    print("Creeper exploding in", i)\nprint("BOOM!")
# The countdown runs immediately and does not cause an actual explosion.

for i in range(5, 0, -1):
    print("Creeper exploding in", i)

print("BOOM!")
