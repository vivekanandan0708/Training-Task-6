def summary(cands):
    cats={}
    for n,skills in cands.items():
        for cat,vals in skills.items():
            cats.setdefault(cat,0)
            cats[cat]+=len(vals)
    print("\nSummary Report")
    for k,v in cats.items():
        print(f"{k}: {v} skills")

def display(cands):
    for n,skills in cands.items():
        print(f"\nCandidate: {n}")
        for cat,vals in skills.items():
            print(f" {cat}")
            for s,l in vals.items():
                print(f"   - {s}: {l}")

def main():
    data={
      "Alice":{"Programming":{"Python":"Advanced","Java":"Intermediate"},"Database":{"SQL":"Advanced"}},
      "Bob":{"Programming":{"Python":"Intermediate","C++":"Beginner"},"Cloud":{"AWS":"Intermediate"}}
    }
    display(data)
    summary(data)
if __name__=="__main__":
    main()
