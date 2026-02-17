for f in *.json; do
  dir="${f%.json}"
  cp "$f" "$dir/system_prompt.json"
done
