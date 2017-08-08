import itertools
import json
jsonList = []
with open('languages.txt', 'r') as f_in, open('nameArray.json', 'w') as f_out:
    for language in f_in:
        jsonList.append(language.replace('.js\n','').replace('_',' ').title())
    f_out.write(json.dumps(jsonList))
