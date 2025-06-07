import spacy

nlp = spacy.load("en_core_web_sm")


def extract_task_info(text):
    doc = nlp(text)
    hours = None
    for ent in doc.ents:
        if ent.label_ == "CARDINAL":
            try:
                hours = float(ent.text)
                break
            except:
                pass

    task = text.split("for")[0].strip()
    return task, hours
