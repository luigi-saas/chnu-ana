import json, os, shutil, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M=os.path.join(ROOT,'tools/art-manifest.json'); RAW=os.path.join(ROOT,'tools/raw')
old,new,src,*credit=sys.argv[1:]
man=json.load(open(M))
if old in man: del man[old]
shutil.copyfile(os.path.join(ROOT,src), os.path.join(RAW,f'{new}.jpg'))
man[new]={'src':os.path.relpath(os.path.join(RAW,f'{new}.jpg'),ROOT),'credit':' '.join(credit)}
json.dump(man,open(M,'w'),indent=1,sort_keys=True,ensure_ascii=False)
print(f'{new} <- {src}')
