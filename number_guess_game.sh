#!/bin/zsh

target=$(( (RANDOM % 10) + 1 ))

while true; do
  echo -n "Guess a number between 1 and 10: "
  read -r guess

  if ! [[ "$guess" =~ ^[0-9]+$ ]]; then
    echo "Please enter a valid integer."
    continue
  fi

  if (( guess > target )); then
    echo "Wrong guess! Too High!"
  elif (( guess < target )); then
    echo "Wrong guess! Too Low!"
  else
    echo "Correct! Good job!"
    exit 0
  fi
done
