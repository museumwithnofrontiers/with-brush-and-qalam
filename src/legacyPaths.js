// The old addresses of this exhibition's legacy site and the record each one
// opens here: a fixed list kept in the site (Inventory Principles, "Old
// legacy addresses are redirected from a fixed list kept in the site").
// Written once, on 2026-12-06, from the data package's items, partners, tags
// and themes (34 items, 4 partners, 18 tags, 17 themes). The ids are stable across
// re-imports, and a new record never has a legacy address, so the list
// doesn't grow.
//
// items: a legacy item page's uid path (/database-item/<uid>/<language>),
// segments joined by "/", lowercase. partners: "<country>/<legacy id>" of a
// legacy partner page (/partner/… and /partner-objects/…), hidden partners
// left out as before. tags: a legacy facet value in an old collection
// address (?material=…), the tag's legacy id. themes: a legacy theme
// number in an old collection address (?theme=…&subtheme=…), legacy's
// theme id, and the theme or sub-theme it names here.
// countries: a legacy country code in an old address (?country=uk) that is
// not the country's ISO code, and the country id it stands for (pass 8, W1r;
// read by viewer-core 2.37.0 and later), written on 2026-12-06 from the
// package's countries.json.
export const legacyPaths = Object.freeze({
  items: Object.freeze({
    "mwnf3/objects/epm/kw/mus21/44": "470d797e-486d-5fa3-a961-b3a1527eec07",
    "mwnf3/objects/epm/qt/mus22/23": "d56fbc83-d137-562e-8b49-e4ffd202595c",
    "mwnf3/objects/epm/qt/mus22/34": "45b19a0c-0267-54d0-a134-624669d15108",
    "mwnf3/objects/epm/uk/mus22/48": "377425e8-db47-571b-85e2-27702d394d1d",
    "mwnf3/objects/exwit/de/mus61/10": "153324a8-e519-57d8-9ec7-0ef9e9514731",
    "mwnf3/objects/exwit/de/mus61/11": "7bb81c6e-f156-5c85-97c7-6d4ff9c72d2f",
    "mwnf3/objects/exwit/de/mus61/12": "9c63fa72-bce6-5d58-8940-da1b2314128d",
    "mwnf3/objects/exwit/de/mus61/13": "c9adaa19-4c93-5160-9d47-37f844b58907",
    "mwnf3/objects/exwit/de/mus61/14": "af6ac5cc-3edf-56af-8d68-ceff2105c2e3",
    "mwnf3/objects/exwit/de/mus61/15": "16f64c35-4b93-51aa-8db9-030e2f96635f",
    "mwnf3/objects/exwit/de/mus61/16": "8217b5c6-5b57-59fe-a372-ac8131ed56b8",
    "mwnf3/objects/exwit/de/mus61/17": "877c71fc-8b32-59f3-839c-5592790f5cab",
    "mwnf3/objects/exwit/de/mus61/18": "b1d831f0-2247-53ad-9ab8-efefb50f5e70",
    "mwnf3/objects/exwit/de/mus61/19": "12f2de8e-9c90-5eb6-a757-3a97d8bb8e5c",
    "mwnf3/objects/exwit/de/mus61/2": "cb87e713-9725-5036-a0d3-fcc95696ca30",
    "mwnf3/objects/exwit/de/mus61/20": "8219a976-856d-576b-8a8e-9a1913eb82a6",
    "mwnf3/objects/exwit/de/mus61/21": "60a920a8-d327-5399-8518-671641d2e4a8",
    "mwnf3/objects/exwit/de/mus61/22": "4f520570-5e30-5e56-b170-0e080f496fd2",
    "mwnf3/objects/exwit/de/mus61/23": "febafe4c-21f1-50da-9cf8-a2a694a8df97",
    "mwnf3/objects/exwit/de/mus61/24": "85cc20cd-a461-5167-878a-c3c21396146d",
    "mwnf3/objects/exwit/de/mus61/25": "8265fb5f-a38e-5161-b5d4-12564e7a63a3",
    "mwnf3/objects/exwit/de/mus61/26": "ef5a49c6-6507-582d-a7dd-488fe165b36a",
    "mwnf3/objects/exwit/de/mus61/27": "c3f71147-7b35-5602-a9cf-2b10eae4e8bc",
    "mwnf3/objects/exwit/de/mus61/28": "9f32f495-7efd-5361-b956-96c4eb2d3e09",
    "mwnf3/objects/exwit/de/mus61/29": "e2295cee-4515-5f3e-9a13-826967d81f74",
    "mwnf3/objects/exwit/de/mus61/3": "f6235379-448e-5847-8d66-127ab7a5d450",
    "mwnf3/objects/exwit/de/mus61/30": "2d0ab34f-6c97-5be0-adec-c434b7c0d438",
    "mwnf3/objects/exwit/de/mus61/31": "1326e39f-55ad-5c14-b5cc-14c0c3ba914a",
    "mwnf3/objects/exwit/de/mus61/4": "f5500008-7897-52cc-bf99-362d3081b035",
    "mwnf3/objects/exwit/de/mus61/5": "f51131bf-c7b8-5f90-82d9-e4a221fbddca",
    "mwnf3/objects/exwit/de/mus61/6": "4731d4cb-b399-5499-95e0-8992f8ed0c48",
    "mwnf3/objects/exwit/de/mus61/7": "240a9072-6ba4-5c4c-a51c-8739e4ee03f9",
    "mwnf3/objects/exwit/de/mus61/8": "112d56d2-756e-5b32-915c-31387a510643",
    "mwnf3/objects/exwit/de/mus61/9": "65d727fa-f4a0-5ab9-9f61-747c086b56f5",
  }),
  partners: Object.freeze({
    "de/Mus61": "bbb5289a-6ccf-5a6e-ac96-c48061c88be9",
    "kw/Mus21": "95483cda-d367-5af3-ad0e-2779b97409cb",
    "qt/Mus22": "d2b9c791-32d7-590a-9a1b-3f6766d360d6",
    "uk/Mus22": "6440f57d-bc25-5c0f-9b16-443be2f69b2a",
  }),
  tags: Object.freeze({
    "dynasty_1c49": "340a717e-2120-5ae1-bdf7-3b333a543051",
    "material_1a78": "452f90e3-94b6-5a42-8488-d1cc810d7652",
    "material_1a87": "f2b23388-2937-5ab6-9cdf-37f50e58d9dc",
    "material_1a8c": "8f28215c-284d-5680-8235-477b003ec8c9",
    "material_1a8d": "6c6706e2-03ad-581b-8458-9f863db19398",
    "material_1ab8": "1fe1df1a-f664-5d50-99f2-63c8e85bdd1e",
    "material_1adc": "8f1747b9-af5e-5dea-92e1-e47675234aa4",
    "material_1adf": "fa0deb2b-6423-58bb-ae98-288cf61756c8",
    "material_1ae8": "ae50b0d8-05f0-50a7-8878-68cf70493ddd",
    "material_213c": "f4348b99-b6f6-5055-9af0-b1eb8bb4e7cf",
    "subject_1db1": "8260d2c5-bd1d-5967-b52d-71d8f0921651",
    "type_1a5c": "02c0846d-afcf-58f1-92c8-f5ab990efecc",
    "type_1c31": "c4f331e0-834f-5bb3-830a-874797b5a242",
    "type_1c7a": "a7328deb-1cf5-5ba7-b28e-e32df439e009",
    "type_1c90": "2dec7dd2-754a-5628-bac1-79cf4a3be1af",
    "type_1d1f": "5f655333-6517-5ce6-bcb2-ecd2487496c6",
    "type_204a": "5e16c302-bda2-511d-9157-83e3705375d3",
    "type_2118": "288b8d2a-edd8-5ebc-b1bf-28da14508573",
  }),
  themes: Object.freeze({
    "0": "39d3011d-76b8-59a2-9889-3c98a526967c",
    "1": "326ddb0c-d7a1-53f5-bcaa-8516c0c93859",
    "2": "7aa652f9-3d7a-5950-ae09-62acd79f2cba",
    "3": "c4623145-c923-5a92-840e-59a70f5c5044",
    "4": "e35e5041-aa99-5b57-93cb-323e3b124b7c",
    "5": "d730136a-6126-5248-9219-65c05233157b",
    "6": "aecff04f-7897-545e-919c-e5f7a5f6651e",
    "7": "2a2c0daa-4c6a-509a-bda8-8d14fc7fd851",
    "8": "307e2c0b-7541-540b-8098-779634923cdc",
    "9": "3cca71b6-8430-5074-87d7-d7fc23a6441e",
    "10": "305c1d8e-112c-5d15-83c6-e4bfbf3d348e",
    "11": "ab0ea891-6907-5c56-bf8c-bda2a6378a90",
    "12": "63f893e2-4d29-5a06-9725-39a71cf2389c",
    "13": "7854ada7-a8f9-53bf-a243-8dd5b2277f24",
    "14": "48cdda94-75f8-517d-875e-082064d5ec30",
    "15": "017d3ecc-7621-534c-a446-8ff49e50e583",
    "16": "d0d91b52-4de7-5a36-8160-5f3eaaf261b4",
  }),
  countries: Object.freeze({
    "pa": "pse",
    "qt": "qat",
    "rm": "rou",
    "sb": "srb",
    "ua": "are",
    "uk": "gbr",
  }),
})
