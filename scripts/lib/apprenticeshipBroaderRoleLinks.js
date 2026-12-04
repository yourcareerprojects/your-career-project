/**
 * Reviewed broader links from an apprenticeship to a role.
 * This apprenticeship's own training occupation is stored separately at strength 3.
 * Every link here is strength 1.
 * A reviewed move may point at another apprenticeship's occupation.
 * It must not point at this apprenticeship's own training occupation.
 */

const LINKS = [
  {
    "fromId": "appr.fluggeraetmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/036dc42f-bd4d-4533-a3cc-fcd313227ce3",
    "strength": 1,
    "reason": "A broader option. Aircraft assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.leichtflugzeugbauer",
    "toId": "http://data.europa.eu/esco/occupation/036dc42f-bd4d-4533-a3cc-fcd313227ce3",
    "strength": 1,
    "reason": "A broader option. Aircraft assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.fischwirt",
    "toId": "http://data.europa.eu/esco/occupation/340b04fd-6312-47e5-80ff-28222a343864",
    "strength": 1,
    "reason": "A broader option. Fishery operations hire this apprenticeship. This is not an engineering degree."
  },
  {
    "fromId": "appr.forstwirt",
    "toId": "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    "strength": 1,
    "reason": "A broader option. Forest-machine operation hires this forestry apprenticeship."
  },
  {
    "fromId": "appr.land-und-baumaschinenmechatroniker",
    "toId": "de-cleanup2026-baumaschinen-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Construction-equipment workshops hire this apprenticeship."
  },
  {
    "fromId": "appr.landwirt",
    "toId": "de-cleanup2026-gemuesebauer",
    "strength": 1,
    "reason": "A broader option. Vegetable growing hires this farming apprenticeship."
  },
  {
    "fromId": "appr.landwirt",
    "toId": "de-cleanup2026-obstbaugaertner",
    "strength": 1,
    "reason": "A broader option. Fruit growing hires this farming apprenticeship."
  },
  {
    "fromId": "appr.tierpfleger",
    "toId": "http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908",
    "strength": 1,
    "reason": "A broader option. Animal training hires this animal-care apprenticeship."
  },
  {
    "fromId": "appr.tierwirt",
    "toId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "strength": 1,
    "reason": "A broader option. Beekeeping hires this livestock apprenticeship."
  },
  {
    "fromId": "appr.tierwirt",
    "toId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "strength": 1,
    "reason": "A broader option. Cattle work hires this livestock apprenticeship."
  },
  {
    "fromId": "appr.tierwirt",
    "toId": "de-cleanup2026-schaefer",
    "strength": 1,
    "reason": "A broader option. Shepherding hires this livestock apprenticeship."
  },
  {
    "fromId": "appr.bauzeichner",
    "toId": "http://data.europa.eu/esco/occupation/c52129d9-4656-4ce8-ba13-8a72a51d5400",
    "strength": 1,
    "reason": "A broader option. Employers still hire this apprenticeship as a technical draughtsperson."
  },
  {
    "fromId": "appr.technischer-systemplaner",
    "toId": "http://data.europa.eu/esco/occupation/c52129d9-4656-4ce8-ba13-8a72a51d5400",
    "strength": 1,
    "reason": "A broader option. Employers still hire this apprenticeship as a technical draughtsperson."
  },
  {
    "fromId": "appr.automobilkaufmann",
    "toId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "strength": 1,
    "reason": "A broader option. Vehicle leasing hires this automotive commercial apprenticeship."
  },
  {
    "fromId": "appr.automobilkaufmann",
    "toId": "http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5",
    "strength": 1,
    "reason": "A broader option. Vehicle rental hires this automotive commercial apprenticeship."
  },
  {
    "fromId": "appr.automobilkaufmann",
    "toId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "strength": 1,
    "reason": "A broader option. Parts advising hires this automotive commercial apprenticeship."
  },
  {
    "fromId": "appr.karosserie-fahrzeugbaumechaniker",
    "toId": "http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5",
    "strength": 1,
    "reason": "A broader option. Vehicle restoration hires this bodywork apprenticeship."
  },
  {
    "fromId": "appr.kraftfahrzeugmechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce",
    "strength": 1,
    "reason": "A broader option. Workshops hire this apprenticeship as a vehicle technician. This is not the staatlich geprüfter Techniker."
  },
  {
    "fromId": "appr.kraftfahrzeugmechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "strength": 1,
    "reason": "A broader option. Vehicle electrical work hires this apprenticeship."
  },
  {
    "fromId": "appr.kraftfahrzeugmechatroniker",
    "toId": "de-cleanup2026-nutzfahrzeugtechniker",
    "strength": 1,
    "reason": "A broader option. Commercial-vehicle workshops hire this apprenticeship."
  },
  {
    "fromId": "appr.kraftfahrzeugmechatroniker",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Technical sales hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.friseur",
    "toId": "de-cleanup2026-barber",
    "strength": 1,
    "reason": "A broader option. Barber shops hire this hairdressing apprenticeship."
  },
  {
    "fromId": "appr.kosmetiker",
    "toId": "de-cleanup2026-beauty-berater",
    "strength": 1,
    "reason": "A broader option. Beauty advising hires this cosmetics apprenticeship."
  },
  {
    "fromId": "appr.kosmetiker",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "strength": 1,
    "reason": "A broader option. Makeup work hires this cosmetics apprenticeship."
  },
  {
    "fromId": "appr.gebaeudereiniger",
    "toId": "de-cleanup2026-glas-und-fassadenreiniger",
    "strength": 1,
    "reason": "A broader option. Facade cleaning hires this cleaning apprenticeship."
  },
  {
    "fromId": "appr.hauswirtschafter",
    "toId": "de-cleanup2026-housekeeping-mitarbeiter",
    "strength": 1,
    "reason": "A broader option. Housekeeping hires this home-economics apprenticeship."
  },
  {
    "fromId": "appr.baustoffpruefer",
    "toId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "strength": 1,
    "reason": "A broader option. Construction-materials laboratories hire this testing apprenticeship."
  },
  {
    "fromId": "appr.bauwerksmechaniker-abbruch-betontrenntechnik",
    "toId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "strength": 1,
    "reason": "A broader option. Demolition and materials recovery hire this apprenticeship."
  },
  {
    "fromId": "appr.vermessungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "A broader option. Cadastral work hires this surveying apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-schutz-sicherheit",
    "toId": "http://data.europa.eu/esco/occupation/933d02c0-3dfa-418f-9c2d-470b525cc42c",
    "strength": 1,
    "reason": "A broader option. Aviation screening hires this security apprenticeship and adds the aviation-security module."
  },
  {
    "fromId": "appr.fachkraft-schutz-sicherheit",
    "toId": "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    "strength": 1,
    "reason": "A broader option. Event security hires this security apprenticeship."
  },
  {
    "fromId": "appr.servicekraft-schutz-sicherheit",
    "toId": "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    "strength": 1,
    "reason": "A broader option. Event security hires this security apprenticeship."
  },
  {
    "fromId": "appr.werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39",
    "strength": 1,
    "reason": "A broader option. Fire services hire this plant-fire apprenticeship. A public-service appointment can still follow."
  },
  {
    "fromId": "appr.industriekaufmann-frau",
    "toId": "de-cleanup2026-aussendienstmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Field sales hires this commercial apprenticeship."
  },
  {
    "fromId": "appr.industriekaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/bfe142b9-a049-4d41-89c4-fd2f34ac56b6",
    "strength": 1,
    "reason": "A broader option. Bookkeeping support hires this apprenticeship."
  },
  {
    "fromId": "appr.industriekaufmann-frau",
    "toId": "de-cleanup2026-innendienstmitarbeiter-vertrieb",
    "strength": 1,
    "reason": "A broader option. Internal sales hires this commercial apprenticeship."
  },
  {
    "fromId": "appr.industriekaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "strength": 1,
    "reason": "A broader option. Sales support hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-bueromanagement",
    "toId": "http://data.europa.eu/esco/occupation/bfe142b9-a049-4d41-89c4-fd2f34ac56b6",
    "strength": 1,
    "reason": "A broader option. Bookkeeping support hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-bueromanagement",
    "toId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "strength": 1,
    "reason": "A broader option. Reception work hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-bueromanagement",
    "toId": "http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652",
    "strength": 1,
    "reason": "A broader option. Office administration hires this apprenticeship."
  },
  {
    "fromId": "appr.personaldienstleistungskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/d8ed1703-9c03-4ea0-83cc-b6169bc54ffd",
    "strength": 1,
    "reason": "A broader option. Personnel administration hires this apprenticeship."
  },
  {
    "fromId": "appr.personaldienstleistungskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/ade351da-7bda-424e-8682-bbdcab2a25be",
    "strength": 1,
    "reason": "A broader option. Payroll hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroanlagenmonteur",
    "toId": "http://data.europa.eu/esco/occupation/269c47e7-9017-4aa6-bce8-49e89a696a64",
    "strength": 1,
    "reason": "A broader option. Site electrical work hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroanlagenmonteur",
    "toId": "de-cleanup2026-photovoltaik-techniker",
    "strength": 1,
    "reason": "A broader option. Photovoltaic service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.elektroniker",
    "toId": "http://data.europa.eu/esco/occupation/269c47e7-9017-4aa6-bce8-49e89a696a64",
    "strength": 1,
    "reason": "A broader option. Site electrical work hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker",
    "toId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "strength": 1,
    "reason": "A broader option. Network electrical work hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker",
    "toId": "de-cleanup2026-photovoltaik-techniker",
    "strength": 1,
    "reason": "A broader option. Photovoltaic service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.elektroniker",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Technical sales hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.elektroniker-automatisierungstechnik",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "strength": 1,
    "reason": "A broader option. Automation maintenance hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-automatisierungstechnik",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.elektroniker-automatisierungstechnik",
    "toId": "de-cleanup2026-robotiktechniker",
    "strength": 1,
    "reason": "A broader option. Robotics maintenance hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-automatisierungstechnik",
    "toId": "de-cleanup2026-sps-programmierer",
    "strength": 1,
    "reason": "A broader option. PLC programming hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-betriebstechnik",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "strength": 1,
    "reason": "A broader option. Automation maintenance hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-betriebstechnik",
    "toId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "strength": 1,
    "reason": "A broader option. Commissioning work hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-betriebstechnik",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.elektroniker-betriebstechnik",
    "toId": "de-cleanup2026-servicetechniker-energieanlagen",
    "strength": 1,
    "reason": "A broader option. Energy-plant service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-betriebstechnik",
    "toId": "de-cleanup2026-servicetechniker-windenergieanlagen",
    "strength": 1,
    "reason": "A broader option. Wind-turbine service hires this trade."
  },
  {
    "fromId": "appr.elektroniker-gebaeude-infrastruktur",
    "toId": "de-cleanup2026-photovoltaik-techniker",
    "strength": 1,
    "reason": "A broader option. Photovoltaic service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-gebaeude-infrastruktur",
    "toId": "de-cleanup2026-servicetechniker-energieanlagen",
    "strength": 1,
    "reason": "A broader option. Energy-plant service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-gebaeudesystemintegration",
    "toId": "de-cleanup2026-photovoltaik-techniker",
    "strength": 1,
    "reason": "A broader option. Photovoltaic service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-gebaeudesystemintegration",
    "toId": "de-cleanup2026-servicetechniker-energieanlagen",
    "strength": 1,
    "reason": "A broader option. Energy-plant service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-geraete-systeme",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-informations-systemtechnik",
    "toId": "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    "strength": 1,
    "reason": "A broader option. Fibre installation hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-informations-systemtechnik",
    "toId": "http://data.europa.eu/esco/occupation/aaeec9a7-dc57-4485-890c-86b3eef735f9",
    "strength": 1,
    "reason": "A broader option. IT support hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-informations-systemtechnik",
    "toId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "strength": 1,
    "reason": "A broader option. Network operations hire this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-informations-systemtechnik",
    "toId": "http://data.europa.eu/esco/occupation/9729c0f3-c9bc-482e-ac59-a82ec3b67ba3",
    "strength": 1,
    "reason": "A broader option. Data-centre operations hire this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-maschinen-antriebstechnik-bb",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.elektroniker-maschinen-antriebstechnik-bb",
    "toId": "de-cleanup2026-sps-programmierer",
    "strength": 1,
    "reason": "A broader option. PLC programming hires this apprenticeship."
  },
  {
    "fromId": "appr.elektroniker-maschinen-antriebstechnik-hwo",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.elektroniker-maschinen-antriebstechnik-hwo",
    "toId": "de-cleanup2026-sps-programmierer",
    "strength": 1,
    "reason": "A broader option. PLC programming hires this apprenticeship."
  },
  {
    "fromId": "appr.industrieelektriker",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.industrieelektriker",
    "toId": "de-cleanup2026-servicetechniker-energieanlagen",
    "strength": 1,
    "reason": "A broader option. Energy-plant service hires this electrical apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-wasserwirtschaft",
    "toId": "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    "strength": 1,
    "reason": "A broader option. Groundwater monitoring hires this water apprenticeship."
  },
  {
    "fromId": "appr.umwelttechnologe-abwasserbewirtschaftung",
    "toId": "http://data.europa.eu/esco/occupation/4542ff68-f809-4ba1-857c-fd26d0914eaa",
    "strength": 1,
    "reason": "A broader option. Drainage operations hire this environmental apprenticeship."
  },
  {
    "fromId": "appr.umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "http://data.europa.eu/esco/occupation/4542ff68-f809-4ba1-857c-fd26d0914eaa",
    "strength": 1,
    "reason": "A broader option. Drainage operations hire this environmental apprenticeship."
  },
  {
    "fromId": "appr.umwelttechnologe-wasserversorgung",
    "toId": "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    "strength": 1,
    "reason": "A broader option. Groundwater monitoring hires this water apprenticeship."
  },
  {
    "fromId": "appr.massschneider",
    "toId": "http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98",
    "strength": 1,
    "reason": "A broader option. Costume making hires this tailoring apprenticeship."
  },
  {
    "fromId": "appr.produktionsmechaniker-textil",
    "toId": "de-cleanup2026-textiltechniker",
    "strength": 1,
    "reason": "A broader option. Textile production hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.produktpruefer-textil",
    "toId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "strength": 1,
    "reason": "A broader option. Clothing-process inspection hires this apprenticeship."
  },
  {
    "fromId": "appr.produktveredler-textil",
    "toId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "strength": 1,
    "reason": "A broader option. Textile printing hires this apprenticeship."
  },
  {
    "fromId": "appr.textil-und-modenaeher",
    "toId": "de-cleanup2026-textiltechniker",
    "strength": 1,
    "reason": "A broader option. Textile production hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.textil-und-modeschneider",
    "toId": "http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98",
    "strength": 1,
    "reason": "A broader option. Costume making hires this tailoring apprenticeship."
  },
  {
    "fromId": "appr.bankkaufmann",
    "toId": "http://data.europa.eu/esco/occupation/bfe142b9-a049-4d41-89c4-fd2f34ac56b6",
    "strength": 1,
    "reason": "A broader option. Bookkeeping support hires this apprenticeship."
  },
  {
    "fromId": "appr.bankkaufmann",
    "toId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "strength": 1,
    "reason": "A broader option. Credit review hires this bank apprenticeship."
  },
  {
    "fromId": "appr.investmentfondskaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "strength": 1,
    "reason": "A broader option. Financial-market operations hire this apprenticeship."
  },
  {
    "fromId": "appr.steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42",
    "strength": 1,
    "reason": "A broader option. Accounting hires this apprenticeship. This is not the tax adviser."
  },
  {
    "fromId": "appr.steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/bfe142b9-a049-4d41-89c4-fd2f34ac56b6",
    "strength": 1,
    "reason": "A broader option. Bookkeeping support hires this apprenticeship."
  },
  {
    "fromId": "appr.steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/ade351da-7bda-424e-8682-bbdcab2a25be",
    "strength": 1,
    "reason": "A broader option. Payroll hires this apprenticeship."
  },
  {
    "fromId": "appr.steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/1f665529-96e9-46c1-99f4-9ffbf9ffa036",
    "strength": 1,
    "reason": "A broader option. Audit firms hire this apprenticeship as an audit assistant. This is not the auditor title."
  },
  {
    "fromId": "appr.konditor",
    "toId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "strength": 1,
    "reason": "A broader option. Chocolate production hires this confectionery apprenticeship."
  },
  {
    "fromId": "appr.gaertner",
    "toId": "de-cleanup2026-baumpfleger",
    "strength": 1,
    "reason": "A broader option. Tree care hires this landscaping apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-gesundheitswesen",
    "toId": "http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409",
    "strength": 1,
    "reason": "A broader option. Hospital administration hires this apprenticeship into clinical coding."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "http://data.europa.eu/esco/occupation/2f5e38a0-6578-4665-bdbd-e2ab505be140",
    "strength": 1,
    "reason": "A broader option. Bar service hires this gastronomy apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/2f5e38a0-6578-4665-bdbd-e2ab505be140",
    "strength": 1,
    "reason": "A broader option. Bar service hires this gastronomy apprenticeship."
  },
  {
    "fromId": "appr.hotelfachmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "strength": 1,
    "reason": "A broader option. Hotel reception hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-hotelmanagement",
    "toId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "strength": 1,
    "reason": "A broader option. Hotel reception hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-versicherungen-finanzanlagen",
    "toId": "http://data.europa.eu/esco/occupation/e91bc34c-0c4f-4ac9-8e2f-8f337d75f9ca",
    "strength": 1,
    "reason": "A broader option. Claims handling hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-versicherungen-finanzanlagen",
    "toId": "de-cleanup2026-versicherungsantragsbearbeiter",
    "strength": 1,
    "reason": "A broader option. Insurance administration hires this apprenticeship."
  },
  {
    "fromId": "appr.sozialversicherungsfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488",
    "strength": 1,
    "reason": "A broader option. Social-insurance advice hires this apprenticeship."
  },
  {
    "fromId": "appr.sozialversicherungsfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652",
    "strength": 1,
    "reason": "A broader option. Office administration hires this apprenticeship."
  },
  {
    "fromId": "appr.anlagenmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "strength": 1,
    "reason": "A broader option. Commissioning work hires this apprenticeship."
  },
  {
    "fromId": "appr.anlagenmechaniker",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.anlagenmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "strength": 1,
    "reason": "A broader option. Welding shops hire this metalwork apprenticeship."
  },
  {
    "fromId": "appr.behaelter-apparatebauer",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.behaelter-apparatebauer",
    "toId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "strength": 1,
    "reason": "A broader option. Welding shops hire this metalwork apprenticeship."
  },
  {
    "fromId": "appr.bootsbauer",
    "toId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "strength": 1,
    "reason": "A broader option. Shipyards hire this boatbuilding apprenticeship."
  },
  {
    "fromId": "appr.feinwerkmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. CNC machining hires this trade."
  },
  {
    "fromId": "appr.feinwerkmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.handzuginstrumentenmacher",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.industriemechaniker",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. CNC machining hires this trade."
  },
  {
    "fromId": "appr.industriemechaniker",
    "toId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "strength": 1,
    "reason": "A broader option. Commissioning work hires this apprenticeship."
  },
  {
    "fromId": "appr.industriemechaniker",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.industriemechaniker",
    "toId": "de-cleanup2026-servicetechniker-windenergieanlagen",
    "strength": 1,
    "reason": "A broader option. Wind-turbine service hires this trade."
  },
  {
    "fromId": "appr.industriemechaniker",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Technical sales hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.mechatroniker",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "strength": 1,
    "reason": "A broader option. Automation maintenance hires this apprenticeship."
  },
  {
    "fromId": "appr.mechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "strength": 1,
    "reason": "A broader option. Commissioning work hires this apprenticeship."
  },
  {
    "fromId": "appr.mechatroniker",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.mechatroniker",
    "toId": "de-cleanup2026-robotiktechniker",
    "strength": 1,
    "reason": "A broader option. Robotics maintenance hires this apprenticeship."
  },
  {
    "fromId": "appr.mechatroniker",
    "toId": "de-cleanup2026-servicetechniker-windenergieanlagen",
    "strength": 1,
    "reason": "A broader option. Wind-turbine service hires this trade."
  },
  {
    "fromId": "appr.mechatroniker",
    "toId": "de-cleanup2026-sps-programmierer",
    "strength": 1,
    "reason": "A broader option. PLC programming hires this apprenticeship."
  },
  {
    "fromId": "appr.mechatroniker",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Technical sales hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.medientechnologe-druck",
    "toId": "http://data.europa.eu/esco/occupation/6175b828-026d-4fb4-8be7-418394e1add0",
    "strength": 1,
    "reason": "A broader option. Digital printing hires this apprenticeship."
  },
  {
    "fromId": "appr.medientechnologe-druck",
    "toId": "http://data.europa.eu/esco/occupation/54ffd31f-ed90-4af4-b877-cd246351ad39",
    "strength": 1,
    "reason": "A broader option. Prepress work hires this apprenticeship."
  },
  {
    "fromId": "appr.medientechnologe-siebdruck",
    "toId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "strength": 1,
    "reason": "A broader option. Textile printing hires this apprenticeship."
  },
  {
    "fromId": "appr.praezisionswerkzeugmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. CNC machining hires this trade."
  },
  {
    "fromId": "appr.produktionstechnologe",
    "toId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "strength": 1,
    "reason": "A broader option. Commissioning work hires this apprenticeship."
  },
  {
    "fromId": "appr.produktionstechnologe",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader option. Production planning hires this apprenticeship."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.technischer-konfektionaer",
    "toId": "de-cleanup2026-textiltechniker",
    "strength": 1,
    "reason": "A broader option. Textile production hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.technischer-modellbauer",
    "toId": "de-cleanup2026-architekturmodellbauer",
    "strength": 1,
    "reason": "A broader option. Architectural model making hires this model-building apprenticeship."
  },
  {
    "fromId": "appr.technischer-produktdesigner",
    "toId": "http://data.europa.eu/esco/occupation/c52129d9-4656-4ce8-ba13-8a72a51d5400",
    "strength": 1,
    "reason": "A broader option. Employers still hire this apprenticeship as a technical draughtsperson."
  },
  {
    "fromId": "appr.werkstoffpruefer",
    "toId": "http://data.europa.eu/esco/occupation/82d75f3b-644a-4582-ad6b-a2a1833e44cb",
    "strength": 1,
    "reason": "A broader option. Non-destructive testing hires this apprenticeship."
  },
  {
    "fromId": "appr.zerspanungsmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. CNC machining hires this trade."
  },
  {
    "fromId": "appr.zupfinstrumentenmacher",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.gestalter-visuelles-marketing",
    "toId": "http://data.europa.eu/esco/occupation/35eb0aa6-b40d-449d-9390-719be8912277",
    "strength": 1,
    "reason": "A broader option. Visual merchandising hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-dialogmarketing",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "strength": 1,
    "reason": "A broader option. Customer service hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-dialogmarketing",
    "toId": "http://data.europa.eu/esco/occupation/f5332f2d-3119-4194-8b5c-d0a5d97f55ef",
    "strength": 1,
    "reason": "A broader option. Advertising sales hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-marketingkommunikation",
    "toId": "http://data.europa.eu/esco/occupation/47e81c7f-2d04-4a60-a8ff-9913c36d8344",
    "strength": 1,
    "reason": "A broader option. Marketing support hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-marketingkommunikation",
    "toId": "http://data.europa.eu/esco/occupation/f5332f2d-3119-4194-8b5c-d0a5d97f55ef",
    "strength": 1,
    "reason": "A broader option. Advertising sales hires this apprenticeship."
  },
  {
    "fromId": "appr.servicefachkraft-dialogmarketing",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "strength": 1,
    "reason": "A broader option. Customer service hires this apprenticeship."
  },
  {
    "fromId": "appr.servicefachkraft-dialogmarketing",
    "toId": "http://data.europa.eu/esco/occupation/f5332f2d-3119-4194-8b5c-d0a5d97f55ef",
    "strength": 1,
    "reason": "A broader option. Advertising sales hires this apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-veranstaltungstechnik",
    "toId": "http://data.europa.eu/esco/occupation/7642cbcc-9839-47fb-b2cf-d4bb831d6c93",
    "strength": 1,
    "reason": "A broader option. Sound work hires this media apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-veranstaltungstechnik",
    "toId": "http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd",
    "strength": 1,
    "reason": "A broader option. Stage machinery hires this event-technology apprenticeship."
  },
  {
    "fromId": "appr.fotograf",
    "toId": "http://data.europa.eu/esco/occupation/480d2853-db07-43d4-847f-7ffdd8d368f5",
    "strength": 1,
    "reason": "A broader option. Photojournalism hires this photography apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-audiovisuelle-medien",
    "toId": "http://data.europa.eu/esco/occupation/47e81c7f-2d04-4a60-a8ff-9913c36d8344",
    "strength": 1,
    "reason": "A broader option. Marketing support hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-audiovisuelle-medien",
    "toId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "strength": 1,
    "reason": "A broader option. Sales support hires this apprenticeship."
  },
  {
    "fromId": "appr.maskenbildner",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "strength": 1,
    "reason": "A broader option. Makeup work hires this cosmetics apprenticeship."
  },
  {
    "fromId": "appr.mediengestalter-bild-und-ton",
    "toId": "http://data.europa.eu/esco/occupation/7642cbcc-9839-47fb-b2cf-d4bb831d6c93",
    "strength": 1,
    "reason": "A broader option. Sound work hires this media apprenticeship."
  },
  {
    "fromId": "appr.mediengestalter-bild-und-ton",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader option. Recording work hires this media apprenticeship."
  },
  {
    "fromId": "appr.mediengestalter-digital-und-print",
    "toId": "http://data.europa.eu/esco/occupation/6175b828-026d-4fb4-8be7-418394e1add0",
    "strength": 1,
    "reason": "A broader option. Digital printing hires this apprenticeship."
  },
  {
    "fromId": "appr.mediengestalter-digital-und-print",
    "toId": "http://data.europa.eu/esco/occupation/54ffd31f-ed90-4af4-b877-cd246351ad39",
    "strength": 1,
    "reason": "A broader option. Prepress work hires this apprenticeship."
  },
  {
    "fromId": "appr.mediengestalter-digital-und-print",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 1,
    "reason": "A broader option. Web design hires this apprenticeship."
  },
  {
    "fromId": "appr.medienkaufmann-digital-und-print",
    "toId": "http://data.europa.eu/esco/occupation/47e81c7f-2d04-4a60-a8ff-9913c36d8344",
    "strength": 1,
    "reason": "A broader option. Marketing support hires this apprenticeship."
  },
  {
    "fromId": "appr.medienkaufmann-digital-und-print",
    "toId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "strength": 1,
    "reason": "A broader option. Sales support hires this apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-metalltechnik",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-metalltechnik",
    "toId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "strength": 1,
    "reason": "A broader option. Welding shops hire this metalwork apprenticeship."
  },
  {
    "fromId": "appr.konstruktionsmechaniker",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this trade."
  },
  {
    "fromId": "appr.konstruktionsmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171",
    "strength": 1,
    "reason": "A broader option. Industrial assembly hires this apprenticeship."
  },
  {
    "fromId": "appr.konstruktionsmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "strength": 1,
    "reason": "A broader option. Welding shops hire this metalwork apprenticeship."
  },
  {
    "fromId": "appr.metallbauer",
    "toId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "strength": 1,
    "reason": "A broader option. Welding shops hire this metalwork apprenticeship."
  },
  {
    "fromId": "appr.metallblasinstrumentenmacher",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.werkzeugmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. CNC machining hires this trade."
  },
  {
    "fromId": "appr.bergbautechnologe",
    "toId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "strength": 1,
    "reason": "A broader option. Drilling operations hire this mining apprenticeship."
  },
  {
    "fromId": "appr.verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-cleanup2026-ziegeleiarbeiter",
    "strength": 1,
    "reason": "A broader option. Brick and clay works hire this minerals apprenticeship."
  },
  {
    "fromId": "appr.berufskraftfahrer",
    "toId": "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    "strength": 1,
    "reason": "A broader option. The passenger-transport side of this apprenticeship is hired as a bus driver."
  },
  {
    "fromId": "appr.eisenbahner-zugverkehrssteuerung",
    "toId": "de-cleanup2026-leit-und-sicherungstechniker",
    "strength": 1,
    "reason": "A broader option. Signalling maintenance hires this apprenticeship."
  },
  {
    "fromId": "appr.eisenbahner-zugverkehrssteuerung",
    "toId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "strength": 1,
    "reason": "A broader option. Points operation hires this signalling apprenticeship."
  },
  {
    "fromId": "appr.eisenbahner-zugverkehrssteuerung",
    "toId": "http://data.europa.eu/esco/occupation/a2fa73d0-7e51-456f-95c6-90f126f52ab8",
    "strength": 1,
    "reason": "A broader option. Train dispatch hires this signalling apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-lagerlogistik",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader option. Logistics planning hires this warehouse apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-lagerlogistik",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader option. Transport dispatch hires this apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-fahrbetrieb",
    "toId": "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    "strength": 1,
    "reason": "A broader option. The passenger-transport side of this apprenticeship is hired as a bus driver."
  },
  {
    "fromId": "appr.fachkraft-fahrbetrieb",
    "toId": "de-cleanup2026-kundenberater-oeffentlicher-verkehr",
    "strength": 1,
    "reason": "A broader option. Public-transport customer advice hires this apprenticeship."
  },
  {
    "fromId": "appr.gleisbauer",
    "toId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "strength": 1,
    "reason": "A broader option. Railway maintenance hires this track apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-kurier-express-post",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "strength": 1,
    "reason": "A broader option. Customer service hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-kurier-express-post",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader option. Transport dispatch hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-verkehrsservice",
    "toId": "de-cleanup2026-kundenberater-oeffentlicher-verkehr",
    "strength": 1,
    "reason": "A broader option. Public-transport customer advice hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-spedition-logistikdienstleistung",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader option. Logistics planning hires this warehouse apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-spedition-logistikdienstleistung",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader option. Transport dispatch hires this apprenticeship."
  },
  {
    "fromId": "appr.luftverkehrskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    "strength": 1,
    "reason": "A broader option. Air-freight coordination hires this aviation commercial apprenticeship."
  },
  {
    "fromId": "appr.schifffahrtskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "strength": 1,
    "reason": "A broader option. Ship brokerage hires this shipping commercial apprenticeship."
  },
  {
    "fromId": "appr.geomatiker",
    "toId": "de-cleanup2026-kartograf",
    "strength": 1,
    "reason": "A broader option. Map production hires this apprenticeship."
  },
  {
    "fromId": "appr.geomatiker",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "A broader option. Cadastral work hires this surveying apprenticeship."
  },
  {
    "fromId": "appr.geomatiker",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this apprenticeship."
  },
  {
    "fromId": "appr.pharmakant",
    "toId": "de-cleanup2026-verfahrenstechniker-pharma",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical production hires this apprenticeship. This is not the pharmacist."
  },
  {
    "fromId": "appr.anlagenmechaniker-shk",
    "toId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "strength": 1,
    "reason": "A broader option. Sprinkler installation hires this building-services apprenticeship."
  },
  {
    "fromId": "appr.anlagenmechaniker-shk",
    "toId": "de-cleanup2026-techniker-hlkt",
    "strength": 1,
    "reason": "A broader option. Heating, ventilation, and air-conditioning service hires this apprenticeship. The catalog role is seniority 2, not the Meister."
  },
  {
    "fromId": "appr.mechatroniker-kaeltetechnik",
    "toId": "de-cleanup2026-techniker-hlkt",
    "strength": 1,
    "reason": "A broader option. Heating, ventilation, and air-conditioning service hires this apprenticeship. The catalog role is seniority 2, not the Meister."
  },
  {
    "fromId": "appr.ofen-und-luftheizungsbauer",
    "toId": "de-cleanup2026-techniker-hlkt",
    "strength": 1,
    "reason": "A broader option. Heating, ventilation, and air-conditioning service hires this apprenticeship. The catalog role is seniority 2, not the Meister."
  },
  {
    "fromId": "appr.fachkraft-arbeitsmarktdienstleistungen",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader option. Employment-agency counselling hires this apprenticeship."
  },
  {
    "fromId": "appr.verwaltungsfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652",
    "strength": 1,
    "reason": "A broader option. Office administration hires this apprenticeship."
  },
  {
    "fromId": "appr.immobilienkaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab",
    "strength": 1,
    "reason": "A broader option. Estate agency work hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-gross-aussenhandel",
    "toId": "de-cleanup2026-aussendienstmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Field sales hires this commercial apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-gross-aussenhandel",
    "toId": "de-cleanup2026-innendienstmitarbeiter-vertrieb",
    "strength": 1,
    "reason": "A broader option. Internal sales hires this commercial apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-gross-aussenhandel",
    "toId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "strength": 1,
    "reason": "A broader option. Sales support hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-e-commerce",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "strength": 1,
    "reason": "A broader option. Customer service hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-e-commerce",
    "toId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "strength": 1,
    "reason": "A broader option. Merchandise planning hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-e-commerce",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader option. Sales roles hire this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-einzelhandel",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "strength": 1,
    "reason": "A broader option. Customer service hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-einzelhandel",
    "toId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "strength": 1,
    "reason": "A broader option. Merchandise planning hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-einzelhandel",
    "toId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "strength": 1,
    "reason": "A broader option. Sales support hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-einzelhandel",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader option. Sales roles hire this apprenticeship."
  },
  {
    "fromId": "appr.verkaeufer",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "strength": 1,
    "reason": "A broader option. Customer service hires this apprenticeship."
  },
  {
    "fromId": "appr.verkaeufer",
    "toId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "strength": 1,
    "reason": "A broader option. Sales support hires this apprenticeship."
  },
  {
    "fromId": "appr.edelsteinfasser",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "strength": 1,
    "reason": "A broader option. Jewellery retail hires this craft apprenticeship."
  },
  {
    "fromId": "appr.edelsteinschleifer",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "strength": 1,
    "reason": "A broader option. Jewellery retail hires this craft apprenticeship."
  },
  {
    "fromId": "appr.gold-silberschmied",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "strength": 1,
    "reason": "A broader option. Jewellery retail hires this craft apprenticeship."
  },
  {
    "fromId": "appr.orgelbauer",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-cleanup2026-innenausbauer",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-markt-sozialforschung",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader option. Market-research analysis hires this apprenticeship."
  },
  {
    "fromId": "appr.fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "strength": 1,
    "reason": "A broader option. Database administration hires this apprenticeship."
  },
  {
    "fromId": "appr.fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/aaeec9a7-dc57-4485-890c-86b3eef735f9",
    "strength": 1,
    "reason": "A broader option. IT support hires this apprenticeship."
  },
  {
    "fromId": "appr.fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "strength": 1,
    "reason": "A broader option. Network operations hire this apprenticeship."
  },
  {
    "fromId": "appr.fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this apprenticeship into software development."
  },
  {
    "fromId": "appr.fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/106f79e4-6264-45f1-9e7a-297435cd684b",
    "strength": 1,
    "reason": "A broader option. Software testing hires this apprenticeship."
  },
  {
    "fromId": "appr.fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "strength": 1,
    "reason": "A broader option. Web development hires this apprenticeship."
  },
  {
    "fromId": "appr.gestalter-immersive-medien",
    "toId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "strength": 1,
    "reason": "A broader option. 3D production hires this apprenticeship."
  },
  {
    "fromId": "appr.gestalter-immersive-medien",
    "toId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "strength": 1,
    "reason": "A broader option. Digital artwork hires this apprenticeship."
  },
  {
    "fromId": "appr.gestalter-immersive-medien",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 1,
    "reason": "A broader option. Interface design hires this apprenticeship."
  },
  {
    "fromId": "appr.it-system-elektroniker",
    "toId": "http://data.europa.eu/esco/occupation/aaeec9a7-dc57-4485-890c-86b3eef735f9",
    "strength": 1,
    "reason": "A broader option. IT support hires this apprenticeship."
  },
  {
    "fromId": "appr.it-system-elektroniker",
    "toId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "strength": 1,
    "reason": "A broader option. Network operations hire this apprenticeship."
  },
  {
    "fromId": "appr.it-system-elektroniker",
    "toId": "http://data.europa.eu/esco/occupation/9729c0f3-c9bc-482e-ac59-a82ec3b67ba3",
    "strength": 1,
    "reason": "A broader option. Data-centre operations hire this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-it-system-management",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "strength": 1,
    "reason": "A broader option. Customer service hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-it-system-management",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Technical sales hires this apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.kaufmann-frau-it-system-management",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader option. Sales roles hire this apprenticeship."
  },
  {
    "fromId": "appr.mathematisch-technischer-softwareentwickler",
    "toId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "strength": 1,
    "reason": "A broader option. Data engineering hires this apprenticeship."
  },
  {
    "fromId": "appr.mathematisch-technischer-softwareentwickler",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this apprenticeship into data science."
  },
  {
    "fromId": "appr.mathematisch-technischer-softwareentwickler",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this apprenticeship into software development."
  },
  {
    "fromId": "appr.fachkraft-baederbetriebe",
    "toId": "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    "strength": 1,
    "reason": "A broader option. Pool supervision hires this baths apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-baederbetriebe",
    "toId": "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    "strength": 1,
    "reason": "A broader option. Swimming instruction hires this baths apprenticeship."
  },
  {
    "fromId": "appr.sport-und-fitnesskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader option. Gyms hire this apprenticeship as a fitness trainer."
  },
  {
    "fromId": "appr.sport-und-fitnesskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "strength": 1,
    "reason": "A broader option. Sports coaching hires this apprenticeship."
  },
  {
    "fromId": "appr.sportfachmann",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader option. Gyms hire this apprenticeship as a fitness trainer."
  },
  {
    "fromId": "appr.sportfachmann",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "strength": 1,
    "reason": "A broader option. Sports coaching hires this apprenticeship."
  },
  {
    "fromId": "appr.umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "de-cleanup2026-recyclingtechniker",
    "strength": 1,
    "reason": "A broader option. Recycling operations hire this waste apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.informationselektroniker",
    "toId": "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    "strength": 1,
    "reason": "A broader option. Fibre installation hires this apprenticeship."
  },
  {
    "fromId": "appr.informationselektroniker",
    "toId": "de-cleanup2026-mobilfunktechniker",
    "strength": 1,
    "reason": "A broader option. Mobile-network service hires this apprenticeship."
  },
  {
    "fromId": "appr.informationselektroniker",
    "toId": "de-cleanup2026-netzwerktechniker",
    "strength": 1,
    "reason": "A broader option. Telecommunications networks hire this apprenticeship."
  },
  {
    "fromId": "appr.informationselektroniker",
    "toId": "de-cleanup2026-telekommunikationstechniker",
    "strength": 1,
    "reason": "A broader option. Telecommunications installation hires this apprenticeship."
  },
  {
    "fromId": "appr.kaufmann-frau-tourismus-freizeit",
    "toId": "de-cleanup2026-reiseberater",
    "strength": 1,
    "reason": "A broader option. Travel agencies hire this apprenticeship as a travel adviser."
  },
  {
    "fromId": "appr.kaufmann-frau-tourismus-freizeit",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader option. Tour guiding hires this tourism apprenticeship."
  },
  {
    "fromId": "appr.tourismuskaufmann",
    "toId": "de-cleanup2026-reiseberater",
    "strength": 1,
    "reason": "A broader option. Travel agencies hire this apprenticeship as a travel adviser."
  },
  {
    "fromId": "appr.tourismuskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader option. Tour guiding hires this tourism apprenticeship."
  },
  {
    "fromId": "appr.bogenmacher",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.geigenbauer",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.holzbearbeitungsmechaniker",
    "toId": "de-cleanup2026-cnc-holztechniker",
    "strength": 1,
    "reason": "A broader option. Industrial woodworking CNC hires this apprenticeship."
  },
  {
    "fromId": "appr.holzblasinstrumentenmacher",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.holzmechaniker",
    "toId": "de-cleanup2026-cnc-holztechniker",
    "strength": 1,
    "reason": "A broader option. Industrial woodworking CNC hires this apprenticeship."
  },
  {
    "fromId": "appr.klavier-cembalobauer",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Instrument workshops hire this making apprenticeship under the general instrument-maker title."
  },
  {
    "fromId": "appr.tischler",
    "toId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "strength": 1,
    "reason": "A broader option. Window making hires this carpentry apprenticeship."
  },
  {
    "fromId": "appr.tischler",
    "toId": "de-cleanup2026-innenausbauer",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this apprenticeship."
  },
  {
    "fromId": "appr.aenderungsschneider",
    "toId": "de-ausbildung-massschneider",
    "strength": 1,
    "reason": "A broader option. Bespoke tailoring hires this alteration apprenticeship. Herrenschneider*in and Damenschneider*in sit on this occupation."
  },
  {
    "fromId": "appr.aenderungsschneider",
    "toId": "de-ausbildung-textil-und-modenaeher",
    "strength": 1,
    "reason": "A broader option. Industrial garment sewing hires this alteration apprenticeship. Näher*in and Textilnäher*in sit on this occupation."
  },
  {
    "fromId": "appr.aenderungsschneider",
    "toId": "http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98",
    "strength": 1,
    "reason": "A broader option. Costume workshops hire this alteration apprenticeship to make and alter costumes."
  },
  {
    "fromId": "appr.aenderungsschneider",
    "toId": "de-ausbildung-polster-und-dekorationsnaeher",
    "strength": 1,
    "reason": "A broader option. Curtain and decorative sewing hires this alteration apprenticeship. Dekorationsnäher*in sits on this occupation."
  },
  {
    "fromId": "appr.aenderungsschneider",
    "toId": "de-ausbildung-produktpruefer-textil",
    "strength": 1,
    "reason": "A broader option. Textile inspection hires this alteration apprenticeship. Textilprüfer*in sits on this occupation."
  },
  {
    "fromId": "appr.aenderungsschneider",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "strength": 1,
    "reason": "A broader option. Garment inspection hires this alteration apprenticeship. The record checks finished clothing against a stated standard."
  },
  {
    "fromId": "appr.asphaltbauer",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Road building hires this asphalt apprenticeship on the same sites. Asphaltbauer*in sits on this occupation as an alternate title."
  },
  {
    "fromId": "appr.asphaltbauer",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Paver and roller operation hires this asphalt apprenticeship. Baumaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.asphaltbauer",
    "toId": "de-ausbildung-strassenwaerter",
    "strength": 1,
    "reason": "A broader option. Road maintenance hires this asphalt apprenticeship after the road is built."
  },
  {
    "fromId": "appr.asphaltbauer",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. Civil-construction sites hire this asphalt apprenticeship into the broader civil occupation."
  },
  {
    "fromId": "appr.aufbereitungsmechaniker",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. General plant operation hires this mineral-processing apprenticeship. Anlagenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.aufbereitungsmechaniker",
    "toId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "strength": 1,
    "reason": "A broader option. Recycling and waste plants hire this mineral-processing apprenticeship. Recyclingtechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.aufbereitungsmechaniker",
    "toId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "strength": 1,
    "reason": "A broader option. Stone and earth plants hire this mineral-processing apprenticeship. Rohstoffaufbereiter*in sits on this occupation."
  },
  {
    "fromId": "appr.aufbereitungsmechaniker",
    "toId": "de-ausbildung-betonfertigteilbauer",
    "strength": 1,
    "reason": "A broader option. Precast-concrete plants hire this mineral-processing apprenticeship."
  },
  {
    "fromId": "appr.aufbereitungsmechaniker",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial maintenance of processing plant hires this apprenticeship."
  },
  {
    "fromId": "appr.aufbereitungsmechaniker",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Plant maintenance hires this mineral-processing apprenticeship to inspect and repair machinery."
  },
  {
    "fromId": "appr.ausbaufacharbeiter",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Drywall is the third year of this fit-out training, and sites hire the two-year qualification into it."
  },
  {
    "fromId": "appr.ausbaufacharbeiter",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "strength": 1,
    "reason": "A broader option. Tiling is the third year of this fit-out training. Fliesenleger*in sits on this occupation."
  },
  {
    "fromId": "appr.ausbaufacharbeiter",
    "toId": "de-ausbildung-estrichleger",
    "strength": 1,
    "reason": "A broader option. Screed is the third year of this fit-out training."
  },
  {
    "fromId": "appr.ausbaufacharbeiter",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plastering is the third year of this fit-out training. Verputzer*in sits on this occupation."
  },
  {
    "fromId": "appr.ausbaufacharbeiter",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "strength": 1,
    "reason": "A broader option. Building insulation is the third year of this fit-out training. Isolierer*in sits on this occupation."
  },
  {
    "fromId": "appr.ausbaufacharbeiter",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade assembly hires this fit-out apprenticeship. Fassadenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.ausbaufacharbeiter",
    "toId": "de-cleanup2026-innenausbauer",
    "strength": 1,
    "reason": "A broader option. Interior fit-out, including acoustic systems, hires this apprenticeship. No acoustic-fitter apprenticeship is stored."
  },
  {
    "fromId": "appr.baecker",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Industrial bakery lines hire this baking apprenticeship as a plant operator."
  },
  {
    "fromId": "appr.baecker",
    "toId": "de-ausbildung-fachverkaeufer-lebensmittelhandwerk",
    "strength": 1,
    "reason": "A broader option. Bakery counters hire this baking apprenticeship. Lebensmittel-Fachverkäufer*in sits on this occupation."
  },
  {
    "fromId": "appr.baecker",
    "toId": "de-ausbildung-konditor",
    "strength": 1,
    "reason": "A broader option. Pastry work hires this baking apprenticeship. Süßwarenbäcker*in sits on this occupation."
  },
  {
    "fromId": "appr.baecker",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "strength": 1,
    "reason": "A broader option. Food-production checking hires this baking apprenticeship to inspect and sort products."
  },
  {
    "fromId": "appr.baugeraetefuehrer",
    "toId": "de-ausbildung-spezialtiefbauer",
    "strength": 1,
    "reason": "A broader option. Special foundation work, including drilling and piling, hires this equipment apprenticeship."
  },
  {
    "fromId": "appr.baugeraetefuehrer",
    "toId": "de-ausbildung-bauwerksmechaniker-abbruch-betontrenntechnik",
    "strength": 1,
    "reason": "A broader option. Structural demolition and concrete cutting hire this equipment apprenticeship. Abbruchtechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.bauwerksabdichter",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Flat-roof waterproofing hires this sealing apprenticeship. Dachabdichter*in sits on this occupation."
  },
  {
    "fromId": "appr.bauwerksabdichter",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. Concrete repair and moisture protection hire this sealing apprenticeship. Bautenschutztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.bauwerksabdichter",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "strength": 1,
    "reason": "A broader option. Building insulation hires this sealing apprenticeship. Isolierer*in sits on this occupation."
  },
  {
    "fromId": "appr.bestattungsfachkraft",
    "toId": "http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c",
    "strength": 1,
    "reason": "A broader option. Cemetery grounds work hires this funeral apprenticeship to prepare burials and keep the grounds."
  },
  {
    "fromId": "appr.beton-stahlbetonbauer",
    "toId": "de-ausbildung-betonfertigteilbauer",
    "strength": 1,
    "reason": "A broader option. Precast concrete plants hire this site-concrete apprenticeship. Fertigteilbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.beton-stahlbetonbauer",
    "toId": "de-cleanup2026-tunnelbauer",
    "strength": 1,
    "reason": "A broader option. Tunnel construction hires this concrete apprenticeship to drive the heading, install support, and line the tunnel."
  },
  {
    "fromId": "appr.beton-stahlbetonbauer",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. Concrete repair and moisture protection hire this concrete apprenticeship. Bautenschutztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.beton-stahlbetonbauer",
    "toId": "de-ausbildung-spezialtiefbauer",
    "strength": 1,
    "reason": "A broader option. Bored piles, shoring, and other special foundations hire this concrete apprenticeship. Gründungstechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.betonfertigteilbauer",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "strength": 1,
    "reason": "A broader option. Site concrete and element assembly hire this precast apprenticeship. Betonbauer*in and Stahlbetonbauer*in sit on this occupation."
  },
  {
    "fromId": "appr.betonfertigteilbauer",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Precast plants hire this apprenticeship to run production machinery. Anlagenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.betonfertigteilbauer",
    "toId": "de-ausbildung-werksteinhersteller",
    "strength": 1,
    "reason": "A broader option. Concrete block and cast-stone production hire this precast apprenticeship. Kunststeinfertiger*in sits on this occupation."
  },
  {
    "fromId": "appr.betonfertigteilbauer",
    "toId": "de-ausbildung-baustoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing concrete and other building materials hires this precast apprenticeship. Baumaterialprüfer*in sits on this occupation."
  },
  {
    "fromId": "appr.betonfertigteilbauer",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. Concrete repair hires this precast apprenticeship. Bautenschutztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.binnenschiffer",
    "toId": "de-ausbildung-binnenschifffahrtskapitaen",
    "strength": 1,
    "reason": "A broader option. The boatmaster step after sailing time and the patent. Schiffsführer*in Binnenfahrt sits on this occupation."
  },
  {
    "fromId": "appr.binnenschiffer",
    "toId": "de-ausbildung-fachkraft-hafenlogistik",
    "strength": 1,
    "reason": "A broader option. Port cargo handling hires this inland-navigation apprenticeship. Umschlagfachkraft Hafen sits on this occupation."
  },
  {
    "fromId": "appr.binnenschiffer",
    "toId": "http://data.europa.eu/esco/occupation/3a3fac9d-323e-4ba6-989b-0e1d44e113cc",
    "strength": 1,
    "reason": "A broader option. Seagoing ships hire this inland-navigation apprenticeship for combined deck and technical work. Matrose*in sits on this record."
  },
  {
    "fromId": "appr.biologielaborant",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. Analytical laboratories, including quality control and environmental testing, hire this biology apprenticeship. Laborant*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.biologielaborant",
    "toId": "http://data.europa.eu/esco/occupation/4a5b3686-eea4-4ba0-b446-33f7b6a95aed",
    "strength": 1,
    "reason": "A broader option. Clinical laboratories hire this biology apprenticeship for diagnostic tests, including microbiology and hygiene."
  },
  {
    "fromId": "appr.biologielaborant",
    "toId": "de-ausbildung-pharmakant",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical production hires this biology apprenticeship. Arzneimittelhersteller*in sits on this occupation."
  },
  {
    "fromId": "appr.biologielaborant",
    "toId": "de-ausbildung-pflanzentechnologe",
    "strength": 1,
    "reason": "A broader option. Plant-breeding and seed laboratories hire this biology apprenticeship. Pflanzenlaborant*in and Züchtungstechniker*in sit on this occupation."
  },
  {
    "fromId": "appr.bodenleger",
    "toId": "de-ausbildung-parkettleger",
    "strength": 1,
    "reason": "A broader option. Wood flooring hires this floor-laying apprenticeship. Bodenleger*in (Holz) sits on this occupation. Sanding and sealing are part of this trade."
  },
  {
    "fromId": "appr.bodenleger",
    "toId": "de-ausbildung-estrichleger",
    "strength": 1,
    "reason": "A broader option. Screed work, the layer under the floor covering, hires this floor-laying apprenticeship. Estrichfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.bodenleger",
    "toId": "de-cleanup2026-innenausbauer",
    "strength": 1,
    "reason": "A broader option. Interior renovation hires this floor-laying apprenticeship to fit floors, linings, partitions, and ceilings."
  },
  {
    "fromId": "appr.boettcher",
    "toId": "de-ausbildung-holzmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial wood products hire this coopering apprenticeship. Holztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.boettcher",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this coopering apprenticeship. Schreiner*in sits on this occupation."
  },
  {
    "fromId": "appr.boettcher",
    "toId": "de-ausbildung-holzbearbeitungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Woodworking machines hire this coopering apprenticeship. Holzmaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.brauer-maelzer",
    "toId": "de-ausbildung-fachkraft-fruchtsafttechnik",
    "strength": 1,
    "reason": "A broader option. Juice and other non-alcoholic drinks hire this brewing apprenticeship. Fruchtsaftproduktionsfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.brauer-maelzer",
    "toId": "de-ausbildung-brenner",
    "strength": 1,
    "reason": "A broader option. Distilling spirits from agricultural raw materials hires this brewing apprenticeship. Schnapsbrenner*in sits on this occupation."
  },
  {
    "fromId": "appr.brauer-maelzer",
    "toId": "de-ausbildung-destillateur",
    "strength": 1,
    "reason": "A broader option. Blending and finishing spirits hires this brewing apprenticeship. Distilling farm raw materials stays on Brenner*in."
  },
  {
    "fromId": "appr.brenner",
    "toId": "de-ausbildung-destillateur",
    "strength": 1,
    "reason": "A broader option. Blending and finishing spirits and liqueurs hires this distilling apprenticeship. Schnapsbrenner*in also sits on Brenner*in, who distils farm raw materials."
  },
  {
    "fromId": "appr.brenner",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. Beverage quality laboratories hire this distilling apprenticeship. Laborant*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.brenner",
    "toId": "de-ausbildung-brauer-maelzer",
    "strength": 1,
    "reason": "A broader option. Brewing and malting hire this distilling apprenticeship. Bierbrauer*in and Mälzer*in sit on this occupation."
  },
  {
    "fromId": "appr.brunnenbauer",
    "toId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "strength": 1,
    "reason": "A broader option. Drill rigs for exploration and construction hire this well-building apprenticeship. Water-well drilling stays on the stored occupation."
  },
  {
    "fromId": "appr.brunnenbauer",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "strength": 1,
    "reason": "A broader option. Drinking-water treatment and distribution hire this well-building apprenticeship. Trinkwassertechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.brunnenbauer",
    "toId": "de-ausbildung-spezialtiefbauer",
    "strength": 1,
    "reason": "A broader option. Special foundations hire this well-building apprenticeship."
  },
  {
    "fromId": "appr.brunnenbauer",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. Earthworks and pipeline construction hire this well-building apprenticeship."
  },
  {
    "fromId": "appr.brunnenbauer",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader option. Soil and rock sampling for ground investigation hires this well-building apprenticeship. Geotechniker*in sits on this record."
  },
  {
    "fromId": "appr.buchbinder",
    "toId": "de-ausbildung-medientechnologe-druckverarbeitung",
    "strength": 1,
    "reason": "A broader option. Industrial print finishing, including books and photobooks, hires this bookbinding apprenticeship. Buchbinder*in (industriell) sits on this occupation."
  },
  {
    "fromId": "appr.buchbinder",
    "toId": "de-ausbildung-packmitteltechnologe",
    "strength": 1,
    "reason": "A broader option. Cartons and packaging hire this bookbinding apprenticeship. Kartonagenhersteller*in sits on this occupation."
  },
  {
    "fromId": "appr.buchbinder",
    "toId": "de-ausbildung-fachkraft-medien-informationsdienste",
    "strength": 1,
    "reason": "A broader option. Library and archive information work hires this bookbinding apprenticeship. Bibliotheksfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.buchhaendler",
    "toId": "de-ausbildung-kaufmann-frau-e-commerce",
    "strength": 1,
    "reason": "A broader option. Online retail hires this bookselling apprenticeship. E-Commerce Fachkraft sits on this occupation."
  },
  {
    "fromId": "appr.buchhaendler",
    "toId": "de-ausbildung-medienkaufmann-digital-und-print",
    "strength": 1,
    "reason": "A broader option. Publishing sales hire this bookselling apprenticeship. Verlagskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.buchhaendler",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "strength": 1,
    "reason": "A broader option. Book wholesale hires this bookselling apprenticeship."
  },
  {
    "fromId": "appr.buchhaendler",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader option. Buying the assortment hires this bookselling apprenticeship. Assistenz Einkäufer*in sits on this record."
  },
  {
    "fromId": "appr.buchhaendler",
    "toId": "de-ausbildung-veranstaltungskaufmann",
    "strength": 1,
    "reason": "A broader option. Readings and book fairs hire this bookselling apprenticeship."
  },
  {
    "fromId": "appr.buchhaendler",
    "toId": "de-ausbildung-fachkraft-medien-informationsdienste",
    "strength": 1,
    "reason": "A broader option. Library and archive information work hires this bookselling apprenticeship. Bibliotheksfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.buehnenmaler-plastiker",
    "toId": "http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c",
    "strength": 1,
    "reason": "A broader option. Building and maintaining props for stage and film hires this scenic-art apprenticeship."
  },
  {
    "fromId": "appr.buehnenmaler-plastiker",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Technical model making hires this scenic-art apprenticeship. Modellbauer*in (technisch) sits on this occupation."
  },
  {
    "fromId": "appr.buersten-pinselmacher",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Brush-making machinery hires this brush-making apprenticeship. Anlagenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.buersten-pinselmacher",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing hires this brush-making apprenticeship. Kunststofftechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.buersten-pinselmacher",
    "toId": "de-ausbildung-holzmechaniker",
    "strength": 1,
    "reason": "A broader option. Wooden handles and other wood products hire this brush-making apprenticeship. Holztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.chemielaborant",
    "toId": "de-ausbildung-lacklaborant",
    "strength": 1,
    "reason": "A broader option. Coatings development and testing hire this chemistry apprenticeship. Beschichtungslaborant*in and Lacktechniker*in sit on this occupation."
  },
  {
    "fromId": "appr.chemielaborant",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing metals, plastics, and other materials hires this chemistry apprenticeship. Materialprüfer*in sits on this occupation."
  },
  {
    "fromId": "appr.chemielaborant",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Chemical production hires this chemistry laboratory apprenticeship. Anlagenfahrer*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.chemielaborant",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "strength": 1,
    "reason": "A broader option. Formulating cosmetics and personal-care products hires this chemistry apprenticeship. Parfümchemiker*in sits on this record."
  },
  {
    "fromId": "appr.chemielaborjungwerker",
    "toId": "de-ausbildung-produktionsfachkraft-chemie",
    "strength": 1,
    "reason": "A broader option. Chemical production, including paints and cleaning products, hires this laboratory-helper apprenticeship. Chemieproduktionshelfer*in sits on this occupation."
  },
  {
    "fromId": "appr.chemielaborjungwerker",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Filling and packaging lines hire this laboratory-helper apprenticeship. Anlagenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.chemielaborjungwerker",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse work hires this laboratory-helper apprenticeship. Hazardous-goods handling is not a separate occupation."
  },
  {
    "fromId": "appr.chemielaborjungwerker",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Skilled chemical-plant operation hires this laboratory-helper apprenticeship. Anlagenfahrer*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.chemikant",
    "toId": "de-ausbildung-pharmakant",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical production hires this chemical-plant apprenticeship. Arzneimittelhersteller*in sits on this occupation."
  },
  {
    "fromId": "appr.chemikant",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "strength": 1,
    "reason": "A broader option. Wastewater treatment hires this chemical-plant apprenticeship. Abwassertechniker*in and Kläranlagenfachkraft sit on this occupation."
  },
  {
    "fromId": "appr.chemikant",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Industrial food and drink production hires this chemical-plant apprenticeship. Lebensmitteltechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.chemikant",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "strength": 1,
    "reason": "A broader option. Water treatment for utilities and industry hires this chemical-plant apprenticeship. Trinkwassertechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.chemikant",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing hires this chemical-plant apprenticeship. Kunststofftechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.chirurgiemechaniker",
    "toId": "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    "strength": 1,
    "reason": "A broader option. Cleaning, inspecting, packing, and sterilising reusable instruments hires this surgical-instrument apprenticeship."
  },
  {
    "fromId": "appr.chirurgiemechaniker",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics outside surgical instruments hires this apprenticeship. Präzisionsmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.chirurgiemechaniker",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining precision metal parts hires this surgical-instrument apprenticeship. CNC-Fachkraft sits on this occupation."
  },
  {
    "fromId": "appr.chirurgiemechaniker",
    "toId": "de-cleanup2026-medizintechniker",
    "strength": 1,
    "reason": "A broader option. Servicing clinical equipment hires this surgical-instrument apprenticeship. Medizintechnische*r Servicetechniker*in sits on this record. Sharpening instruments stays on the stored occupation."
  },
  {
    "fromId": "appr.chirurgiemechaniker",
    "toId": "de-ausbildung-zahntechniker",
    "strength": 1,
    "reason": "A broader option. Dental prosthetics hire this surgical-instrument apprenticeship. No dental-instrument maker is stored."
  },
  {
    "fromId": "appr.chirurgiemechaniker",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Prototypes and technical models hire this surgical-instrument apprenticeship. Prototypenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.dachdecker",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Cladding the building envelope hires this roofing apprenticeship. Fassadenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.dachdecker",
    "toId": "de-cleanup2026-solartechniker",
    "strength": 1,
    "reason": "A broader option. Installing photovoltaic systems hires this roofing apprenticeship. Photovoltaikmonteur*in sits on this record."
  },
  {
    "fromId": "appr.dachdecker",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "strength": 1,
    "reason": "A broader option. Insulating roofs and walls hires this roofing apprenticeship. Dämmtechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.dachdecker",
    "toId": "de-ausbildung-klempner",
    "strength": 1,
    "reason": "A broader option. Sheet-metal roofing, gutters, and flashings hire this roofing apprenticeship. Spengler*in and Blechner*in sit on this occupation."
  },
  {
    "fromId": "appr.dachdecker",
    "toId": "de-ausbildung-zimmerer",
    "strength": 1,
    "reason": "A broader option. Timber structures hire this roofing apprenticeship. Dachdecker-Zimmerer*in sits on this occupation."
  },
  {
    "fromId": "appr.destillateur",
    "toId": "de-ausbildung-brenner",
    "strength": 1,
    "reason": "A broader option. Distilling spirits from agricultural raw materials hires this blending apprenticeship. Farm-fruit distillation stays on Brenner*in."
  },
  {
    "fromId": "appr.destillateur",
    "toId": "de-ausbildung-brauer-maelzer",
    "strength": 1,
    "reason": "A broader option. Brewing and malting hire this distilling apprenticeship. Bierbrauer*in and Mälzer*in sit on this occupation."
  },
  {
    "fromId": "appr.destillateur",
    "toId": "de-ausbildung-fachkraft-fruchtsafttechnik",
    "strength": 1,
    "reason": "A broader option. Juice production hires this distilling apprenticeship. Fruchtsaftproduktionsfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.destillateur",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "strength": 1,
    "reason": "A broader option. Checking drink and food products hires this distilling apprenticeship. No beverage-only inspector is stored."
  },
  {
    "fromId": "appr.drechsler",
    "toId": "de-ausbildung-holzspielzeugmacher",
    "strength": 1,
    "reason": "A broader option. Wooden toys hire this woodturning apprenticeship. Spielzeugmacher*in Holz sits on this occupation."
  },
  {
    "fromId": "appr.drechsler",
    "toId": "de-ausbildung-holzmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial wood components, including stair and railing parts, hire this woodturning apprenticeship. Holztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.drechsler",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery and furniture hire this woodturning apprenticeship. Schreiner*in sits on this occupation."
  },
  {
    "fromId": "appr.drechsler",
    "toId": "de-ausbildung-holzblasinstrumentenmacher",
    "strength": 1,
    "reason": "A broader option. Woodwind instruments hire this woodturning apprenticeship. Holzblasinstrumentenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.drechsler",
    "toId": "de-cleanup2026-cnc-holztechniker",
    "strength": 1,
    "reason": "A broader option. Computer-controlled wood machines hire this woodturning apprenticeship. CNC-Fachkraft für Holzbearbeitung sits on this record."
  },
  {
    "fromId": "appr.drechsler",
    "toId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "strength": 1,
    "reason": "A broader option. Restoring and repairing furniture hires this woodturning apprenticeship."
  },
  {
    "fromId": "appr.drogist",
    "toId": "de-cleanup2026-beauty-berater",
    "strength": 1,
    "reason": "A broader option. Advising on cosmetics, skincare, and fragrance hires this drugstore apprenticeship. Kosmetikfachberater*in sits on this record."
  },
  {
    "fromId": "appr.drogist",
    "toId": "http://data.europa.eu/esco/occupation/d871af8b-f6d7-4377-b609-d422afe3b5de",
    "strength": 1,
    "reason": "A broader option. Running a drugstore hires this drugstore apprenticeship."
  },
  {
    "fromId": "appr.drogist",
    "toId": "de-ausbildung-pharmazeutisch-kaufmaennischer-angestellter",
    "strength": 1,
    "reason": "A broader option. Commercial pharmacy work hires this drugstore apprenticeship. PKA and Apothekenkaufmann/frau sit on this occupation."
  },
  {
    "fromId": "appr.drogist",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "strength": 1,
    "reason": "A broader option. Wholesale and field sales hire this drugstore apprenticeship. No cosmetics-only representative is stored."
  },
  {
    "fromId": "appr.drogist",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader option. Buying goods for a retailer hires this drugstore apprenticeship. Einkaufsassistent*in sits on this record."
  },
  {
    "fromId": "appr.drogist",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. General retail hires this drugstore apprenticeship. Einzelhandelskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.drogist",
    "toId": "de-ausbildung-kaufmann-frau-e-commerce",
    "strength": 1,
    "reason": "A broader option. Online retail hires this drugstore apprenticeship. E-Commerce Fachkraft sits on this occupation."
  },
  {
    "fromId": "appr.estrichleger",
    "toId": "de-ausbildung-bodenleger",
    "strength": 1,
    "reason": "A broader option. Textile, vinyl, and wood floor coverings hire this screed apprenticeship."
  },
  {
    "fromId": "appr.estrichleger",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "strength": 1,
    "reason": "A broader option. Tiled floors and walls hire this screed apprenticeship. Fliesenleger*in sits on this occupation."
  },
  {
    "fromId": "appr.estrichleger",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Drywall and interior partitions hire this screed apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.estrichleger",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "strength": 1,
    "reason": "A broader option. Underfloor heating and other building services hire this screed apprenticeship. Installateur*in und Heizungsbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.estrichleger",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "strength": 1,
    "reason": "A broader option. Insulation, including impact sound under floors, hires this screed apprenticeship. Isolierer*in sits on this occupation."
  },
  {
    "fromId": "appr.estrichleger",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. Protecting buildings against moisture and decay hires this screed apprenticeship. Bautenschutztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-agrarservice",
    "toId": "http://data.europa.eu/esco/occupation/6eb85dd0-1188-4081-bf54-1345fb5de3ca",
    "strength": 1,
    "reason": "A broader option. Running a biogas plant hires this agricultural-service apprenticeship. Techniker*in für Biogasanlagen sits on this record."
  },
  {
    "fromId": "appr.fachkraft-agrarservice",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "strength": 1,
    "reason": "A broader option. Agricultural wholesale hires this agricultural-service apprenticeship. No cooperative or farm-supply clerk is stored."
  },
  {
    "fromId": "appr.fachkraft-agrarservice",
    "toId": "de-ausbildung-land-und-baumaschinenmechatroniker",
    "strength": 1,
    "reason": "A broader option. Servicing farm machinery hires this agricultural-service apprenticeship. Landmaschinenmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-agrarservice",
    "toId": "de-ausbildung-landwirt",
    "strength": 1,
    "reason": "A broader option. Crop and livestock farming hires this agricultural-service apprenticeship. Landwirtschaftliche Fachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-agrarservice",
    "toId": "de-ausbildung-gaertner",
    "strength": 1,
    "reason": "A broader option. Public green space hires this agricultural-service apprenticeship. Landschaftsgärtner*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-fruchtsafttechnik",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. Beverage quality laboratories hire this juice apprenticeship. Laborant*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-fruchtsafttechnik",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Industrial food production hires this juice apprenticeship. Lebensmitteltechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-fruchtsafttechnik",
    "toId": "de-ausbildung-brauer-maelzer",
    "strength": 1,
    "reason": "A broader option. Brewing and malting hire this juice apprenticeship. Bierbrauer*in and Mälzer*in sit on this occupation."
  },
  {
    "fromId": "appr.fachkraft-fruchtsafttechnik",
    "toId": "de-ausbildung-destillateur",
    "strength": 1,
    "reason": "A broader option. Blending and finishing spirits hires this juice apprenticeship. Schnapsbrenner*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-fruchtsafttechnik",
    "toId": "de-ausbildung-weintechnologe",
    "strength": 1,
    "reason": "A broader option. Cellar work and wine production hire this juice apprenticeship. Weinbereitungstechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-hafenlogistik",
    "toId": "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    "strength": 1,
    "reason": "A broader option. Container cranes and straddle carriers hire this harbor apprenticeship. Hafenkranführer*in and Straddle-Kranführer*in sit on this record."
  },
  {
    "fromId": "appr.fachkraft-hafenlogistik",
    "toId": "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    "strength": 1,
    "reason": "A broader option. Forklifts in the terminal hire this harbor apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-hafenlogistik",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse logistics hires this harbor apprenticeship. Lagerfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-hafenlogistik",
    "toId": "de-ausbildung-binnenschiffer",
    "strength": 1,
    "reason": "A broader option. Inland vessels hire this harbor apprenticeship. Flussschiffer*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-hafenlogistik",
    "toId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "strength": 1,
    "reason": "A broader option. Freight forwarding hires this harbor apprenticeship. Speditionskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-holz-bautenschutz",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. The three-year building-protection trade hires this two-year apprenticeship. Holzschutzfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-holz-bautenschutz",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Coating facades and other surfaces hires this building-protection apprenticeship. Beschichter*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-holz-bautenschutz",
    "toId": "de-ausbildung-zimmerer",
    "strength": 1,
    "reason": "A broader option. Timber structures hire this building-protection apprenticeship. Holzbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-holz-bautenschutz",
    "toId": "de-ausbildung-schaedlingsbekaempfer",
    "strength": 1,
    "reason": "A broader option. General pest control hires this building-protection apprenticeship. Kammerjäger*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-kurier-express-post",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader option. Planning freight and deliveries hires this courier apprenticeship. Frachtdisponent*in sits on this record."
  },
  {
    "fromId": "appr.fachkraft-kurier-express-post",
    "toId": "de-ausbildung-kaufmann-frau-kurier-express-post",
    "strength": 1,
    "reason": "A broader option. Post-office and parcel-shop work hires this courier apprenticeship. Postkaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-kurier-express-post",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse and dispatch logistics hire this courier apprenticeship. No fulfillment clerk is stored."
  },
  {
    "fromId": "appr.fachkraft-kurier-express-post",
    "toId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "strength": 1,
    "reason": "A broader option. Advising customers of a logistics company hires this courier apprenticeship. Speditionskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-kurier-express-post",
    "toId": "de-ausbildung-berufskraftfahrer",
    "strength": 1,
    "reason": "A broader option. Truck driving hires this courier apprenticeship. LKW-Fahrer*in sits on this occupation. Parcel delivery stays on the stored occupation."
  },
  {
    "fromId": "appr.fachkraft-lebensmitteltechnik",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Food and packaging machines hire this food-production apprenticeship. Anlagenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lebensmitteltechnik",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. Food-quality laboratories hire this food-production apprenticeship. Laborant*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lebensmitteltechnik",
    "toId": "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    "strength": 1,
    "reason": "A broader option. Inspecting food safety hires this food-production apprenticeship. Qualitätskontrolleur*in in der Lebensmittelproduktion sits on this record."
  },
  {
    "fromId": "appr.fachkraft-lebensmitteltechnik",
    "toId": "de-ausbildung-milchtechnologe",
    "strength": 1,
    "reason": "A broader option. Dairy processing hires this food-production apprenticeship. Molkereifachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lebensmitteltechnik",
    "toId": "de-ausbildung-brauer-maelzer",
    "strength": 1,
    "reason": "A broader option. Brewing and malting hire this food-production apprenticeship. Bierbrauer*in and Mälzer*in sit on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lebensmitteltechnik",
    "toId": "de-ausbildung-fachkraft-fruchtsafttechnik",
    "strength": 1,
    "reason": "A broader option. Juice production hires this food-production apprenticeship. Fruchtsaftproduktionsfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederherstellung-gerbereitechnik",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. Laboratory analysis hires this tannery apprenticeship. Laborant*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederherstellung-gerbereitechnik",
    "toId": "de-ausbildung-produktveredler-textil",
    "strength": 1,
    "reason": "A broader option. Finishing and coating textiles hires this tannery apprenticeship. Textilveredler*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederherstellung-gerbereitechnik",
    "toId": "de-ausbildung-fachkraft-lederverarbeitung",
    "strength": 1,
    "reason": "A broader option. Making leather goods hires this tannery apprenticeship. Lederwarenmacher*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederherstellung-gerbereitechnik",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Chemical-plant operation hires this tannery apprenticeship. Anlagenfahrer*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederverarbeitung",
    "toId": "de-ausbildung-sattler",
    "strength": 1,
    "reason": "A broader option. Saddlery, including leather for vehicles, hires this leather-goods apprenticeship. No vehicle saddler is stored."
  },
  {
    "fromId": "appr.fachkraft-lederverarbeitung",
    "toId": "de-ausbildung-massschuhmacher",
    "strength": 1,
    "reason": "A broader option. Bespoke shoemaking hires this leather-goods apprenticeship. Schuhmacher*in (Maßarbeit) sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederverarbeitung",
    "toId": "de-ausbildung-schuhfertiger",
    "strength": 1,
    "reason": "A broader option. Industrial shoe production hires this leather-goods apprenticeship. Schuhmacher*in (industriell) sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederverarbeitung",
    "toId": "de-ausbildung-polsterer",
    "strength": 1,
    "reason": "A broader option. Upholstering furniture and vehicle seats hires this leather-goods apprenticeship. Möbelpolsterer*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-lederverarbeitung",
    "toId": "http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98",
    "strength": 1,
    "reason": "A broader option. Making costumes hires this leather-goods apprenticeship."
  },
  {
    "fromId": "appr.fachkraft-lederverarbeitung",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. Retail sales hire this leather-goods apprenticeship. No leather-goods adviser is stored."
  },
  {
    "fromId": "appr.fachkraft-medien-informationsdienste",
    "toId": "de-ausbildung-buchhaendler",
    "strength": 1,
    "reason": "A broader option. Selling books hires this information-services apprenticeship. Sortimentsbuchhändler*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-moebel-kuechen-umzugsservice",
    "toId": "de-ausbildung-berufskraftfahrer",
    "strength": 1,
    "reason": "A broader option. Driving a furniture truck hires this furniture-and-removal apprenticeship. LKW-Fahrer*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-moebel-kuechen-umzugsservice",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader option. Planning removals and freight hires this furniture-and-removal apprenticeship. Frachtdisponent*in sits on this record."
  },
  {
    "fromId": "appr.fachkraft-moebel-kuechen-umzugsservice",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse logistics hire this furniture-and-removal apprenticeship. Lagerfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-moebel-kuechen-umzugsservice",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Making furniture hires this furniture-and-removal apprenticeship. Möbeltischler*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-strassen-verkehrstechnik",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Building roads and paved surfaces hires this road-and-traffic apprenticeship. No paver is stored."
  },
  {
    "fromId": "appr.fachkraft-strassen-verkehrstechnik",
    "toId": "de-ausbildung-strassenwaerter",
    "strength": 1,
    "reason": "A broader option. Road maintenance and winter service hire this road-and-traffic apprenticeship. Straßenpflegefachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-strassen-verkehrstechnik",
    "toId": "de-ausbildung-gleisbauer",
    "strength": 1,
    "reason": "A broader option. Building and maintaining track hires this road-and-traffic apprenticeship. Bahngleisbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-strassen-verkehrstechnik",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating construction machines hires this road-and-traffic apprenticeship. Baumaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-systemgastronomie",
    "toId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "strength": 1,
    "reason": "A broader option. Restaurant service and event catering hire this system-catering apprenticeship. Restaurantfachkraft (Service) sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-systemgastronomie",
    "toId": "de-ausbildung-fachkraft-kueche",
    "strength": 1,
    "reason": "A broader option. Canteen and community-kitchen work hires this system-catering apprenticeship. Beikoch/-köchin sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-systemgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader option. Buying goods hires this system-catering apprenticeship. Einkaufsassistent*in sits on this record. No restaurant buyer is stored."
  },
  {
    "fromId": "appr.fachkraft-systemgastronomie",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "strength": 1,
    "reason": "A broader option. Hotel operations hire this system-catering apprenticeship. Hotelfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-kueche",
    "toId": "de-ausbildung-koch",
    "strength": 1,
    "reason": "A broader option. The full cooking apprenticeship hires this kitchen apprenticeship. Küchenfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-kueche",
    "toId": "de-ausbildung-fachkraft-systemgastronomie",
    "strength": 1,
    "reason": "A broader option. Chain and fast-food operations hire this kitchen apprenticeship. Fast-Food-Fachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachkraft-kueche",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Industrial food production, including convenience foods, hires this kitchen apprenticeship. Lebensmittelproduktionsfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachlagerist",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. The three-year warehouse apprenticeship, including shipping warehouses, hires this warehouse apprenticeship. Lagerfachkraft sits on this occupation. No fulfillment clerk is stored."
  },
  {
    "fromId": "appr.fachlagerist",
    "toId": "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    "strength": 1,
    "reason": "A broader option. Forklift work hires this warehouse apprenticeship. Picking orders stays on the stored occupation."
  },
  {
    "fromId": "appr.fachlagerist",
    "toId": "de-ausbildung-fachkraft-kurier-express-post",
    "strength": 1,
    "reason": "A broader option. Sorting and delivering parcels hires this warehouse apprenticeship. Zustellfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.fachverkaeufer-lebensmittelhandwerk",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. Supermarket and general retail hire this food-craft sales apprenticeship. Einzelhandelskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.fachverkaeufer-lebensmittelhandwerk",
    "toId": "de-ausbildung-fachkraft-gastronomie",
    "strength": 1,
    "reason": "A broader option. Guest service in cafés, snack bars, and catering hires this food-craft sales apprenticeship. Servicekraft Gastronomie sits on this occupation."
  },
  {
    "fromId": "appr.fahrradmonteur",
    "toId": "de-ausbildung-zweiradmechatroniker",
    "strength": 1,
    "reason": "A broader option. The broader cycle trade, including motorcycles, hires this bicycle-repair apprenticeship. Fahrradmechaniker*in sits on both records."
  },
  {
    "fromId": "appr.fahrradmonteur",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. Retail sales hire this bicycle-repair apprenticeship. No bicycle-only seller is stored."
  },
  {
    "fromId": "appr.fahrzeuginterieur-mechaniker",
    "toId": "de-ausbildung-sattler",
    "strength": 1,
    "reason": "A broader option. Saddlery, including leather for vehicles, hires this vehicle-interior apprenticeship. No vehicle saddler is stored. Lederwarenmacher*in sits on this saddler."
  },
  {
    "fromId": "appr.fahrzeuginterieur-mechaniker",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Fitting rooms with textiles and upholstery hires this vehicle-interior apprenticeship. Innenausstatter*in sits on this occupation. Vehicle interiors stay on the stored occupation."
  },
  {
    "fromId": "appr.fahrzeuginterieur-mechaniker",
    "toId": "de-ausbildung-polsterer",
    "strength": 1,
    "reason": "A broader option. Upholstery hires this vehicle-interior apprenticeship. Möbelpolsterer*in sits on this occupation."
  },
  {
    "fromId": "appr.fahrzeuginterieur-mechaniker",
    "toId": "de-ausbildung-karosserie-fahrzeugbaumechaniker",
    "strength": 1,
    "reason": "A broader option. Vehicle body construction hires this vehicle-interior apprenticeship. Karosseriebauer*in sits on this occupation. The separate body-builder record is excluded."
  },
  {
    "fromId": "appr.fahrzeuginterieur-mechaniker",
    "toId": "de-cleanup2026-fahrzeugaufbereiter",
    "strength": 1,
    "reason": "A broader option. Vehicle cleaning and surface care hire this vehicle-interior apprenticeship. Autoaufbereiter*in sits on this record."
  },
  {
    "fromId": "appr.fahrzeuginterieur-mechaniker",
    "toId": "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    "strength": 1,
    "reason": "A broader option. Leading a vehicle workshop hires this vehicle-interior apprenticeship. No body-shop lead is stored. Leitung der Autoreparaturwerkstatt sits on this record. The theater workshop lead is excluded. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fahrzeuglackierer",
    "toId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "strength": 1,
    "reason": "A broader option. Industrial coating, including powder coating, hires this vehicle-painting apprenticeship. No industrial painter and no powder coater are stored separately. Oberflächenbeschichter*in (Technik) sits on this process mechanic. Galvanic work stays on Oberflächenbeschichter*in."
  },
  {
    "fromId": "appr.fahrzeuglackierer",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Painting and coating buildings and other surfaces hires this vehicle-painting apprenticeship. Beschichter*in sits on this occupation."
  },
  {
    "fromId": "appr.fahrzeuglackierer",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Vehicle film and lettering hire this vehicle-painting apprenticeship. Werbetechniker*in sits on this sign maker. No vehicle wrapper is stored."
  },
  {
    "fromId": "appr.fahrzeuglackierer",
    "toId": "de-cleanup2026-fahrzeugaufbereiter",
    "strength": 1,
    "reason": "A broader option. Vehicle surface care after painting hires this vehicle-painting apprenticeship. Autoaufbereiter*in sits on this record."
  },
  {
    "fromId": "appr.fahrzeuglackierer",
    "toId": "de-ausbildung-karosserie-fahrzeugbaumechaniker",
    "strength": 1,
    "reason": "A broader option. Vehicle body construction hires this vehicle-painting apprenticeship. Karosseriebauer*in sits on this occupation. The separate body-builder record is excluded."
  },
  {
    "fromId": "appr.fahrzeuglackierer",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "strength": 1,
    "reason": "A broader option. Assessing vehicle damage hires this vehicle-painting apprenticeship. No repair-cost calculator is stored. Kfz-Gutachter*in für Schäden und Bewertung sits on this examiner. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.fahrzeuglackierer",
    "toId": "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    "strength": 1,
    "reason": "A broader option. Leading a vehicle workshop hires this vehicle-painting apprenticeship. No paint-shop lead is stored. Leitung der Autoreparaturwerkstatt sits on this record. The theater workshop lead is excluded. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this facade apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "de-ausbildung-metallbauer",
    "strength": 1,
    "reason": "A broader option. Metal construction, including frames and facades, hires this facade apprenticeship. Metallkonstrukteur*in sits on this occupation. The ornamental metalworker is excluded."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "de-ausbildung-glaser",
    "strength": 1,
    "reason": "A broader option. Installing glass hires this facade apprenticeship. Fenstermonteur*in (Glas) sits on this occupation. The separate glazing record is excluded."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Roofing, the neighboring building envelope, hires this facade apprenticeship. The separate roofer record is excluded."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "de-ausbildung-klempner",
    "strength": 1,
    "reason": "A broader option. Architectural sheet metal hires this facade apprenticeship. Spengler*in and Blechner*in sit on this occupation."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External-wall insulation hires this facade apprenticeship. WDVS-Monteur*in and Fachkraft für Fassadendämmung sit on this record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "de-ausbildung-geruestbauer",
    "strength": 1,
    "reason": "A broader option. Scaffolding for work on the building envelope hires this facade apprenticeship. Baugerüstbauer*in sits on this occupation. The separate scaffold record is excluded."
  },
  {
    "fromId": "appr.fassadenmonteur",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader option. Construction planning and site work hire this facade apprenticeship. Bautechniker*in is not stored separately. Techniker*in für Bau sits on this technician. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.feinoptiker",
    "toId": "de-ausbildung-augenoptiker",
    "strength": 1,
    "reason": "A broader option. The eyewear trade hires this precision-optics apprenticeship. This record is titled Optiker*in. Brillenoptiker*in sits on it. Augenoptiker*in is also stored on Optometrist*in, which examines eyes and is a different occupation."
  },
  {
    "fromId": "appr.feinoptiker",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hires this precision-optics apprenticeship. Feinmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.feinoptiker",
    "toId": "de-ausbildung-mikrotechnologe",
    "strength": 1,
    "reason": "A broader option. Microsystems and semiconductor manufacturing hire this precision-optics apprenticeship. Halbleitertechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.feinoptiker",
    "toId": "de-ausbildung-glasapparatebauer",
    "strength": 1,
    "reason": "A broader option. Scientific glasswork hires this precision-optics apprenticeship. Laborglasbläser*in sits on this occupation."
  },
  {
    "fromId": "appr.feinoptiker",
    "toId": "de-cleanup2026-medizintechniker",
    "strength": 1,
    "reason": "A broader option. Servicing medical devices hires this precision-optics apprenticeship. Medizinprodukte-Techniker*in sits on this record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.feinoptiker",
    "toId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "strength": 1,
    "reason": "A broader option. Optics production hires this precision-optics apprenticeship. Optikfertigungstechniker*in sits on this occupation. The general machine operator is a different record."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-oberflaechenbeschichter",
    "strength": 1,
    "reason": "A broader option. Coating and electroplating hire this fine-polishing apprenticeship. Galvaniseur*in sits on this occupation. Industrial painting stays on Verfahrensmechaniker*in für Beschichtungstechnik."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hires this fine-polishing apprenticeship. Feinmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Toolmaking hires this fine-polishing apprenticeship. Werkzeugbauer*in sits on this occupation. The separate toolmaker records are excluded."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision machining hires this fine-polishing apprenticeship. CNC-Fachkraft sits on this occupation. The separate machining record is excluded."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-edelsteinschleifer",
    "strength": 1,
    "reason": "A broader option. Cutting and polishing gemstones hires this fine-polishing apprenticeship. Steinschleifer*in sits on this occupation."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Precious-metal work hires this fine-polishing apprenticeship. Goldschmied*in sits on this smith."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-cleanup2026-fahrzeugaufbereiter",
    "strength": 1,
    "reason": "A broader option. Polishing and caring for vehicle surfaces hires this fine-polishing apprenticeship. Autoaufbereiter*in sits on this record."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Polishing and making optical parts hires this fine-polishing apprenticeship. Optiktechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.feinpolierer",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Inspecting materials and surfaces hires this fine-polishing apprenticeship. Materialprüfer*in sits on this occupation. No surface-technology inspector is stored separately."
  },
  {
    "fromId": "appr.feuerungs-schornsteinbauer",
    "toId": "de-ausbildung-ofen-und-luftheizungsbauer",
    "strength": 1,
    "reason": "A broader option. Stoves, fireplaces, and warm-air heating hire this furnace and chimney apprenticeship. Ofenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.feuerungs-schornsteinbauer",
    "toId": "de-ausbildung-maurer",
    "strength": 1,
    "reason": "A broader option. Masonry hires this furnace and chimney apprenticeship. The separate bricklayer record is excluded."
  },
  {
    "fromId": "appr.feuerungs-schornsteinbauer",
    "toId": "de-ausbildung-industrie-isolierer",
    "strength": 1,
    "reason": "A broader option. Industrial and high-temperature insulation hires this furnace and chimney apprenticeship. Wärmeisolierer*in sits on this occupation. Building insulation is Wärme-, Kälte- und Schallschutzisolierer*in."
  },
  {
    "fromId": "appr.feuerungs-schornsteinbauer",
    "toId": "de-ausbildung-schornsteinfeger",
    "strength": 1,
    "reason": "A broader option. Sweeping and inspecting chimneys and heating systems hires this furnace and chimney apprenticeship. Kehrer*in sits on this occupation."
  },
  {
    "fromId": "appr.feuerungs-schornsteinbauer",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "strength": 1,
    "reason": "A broader option. Sanitary, heating, and air-conditioning installation hires this furnace and chimney apprenticeship. SHK-Anlagenmechaniker*in sits on this occupation. The general plant mechanic is a different record."
  },
  {
    "fromId": "appr.feuerungs-schornsteinbauer",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader option. Advice on building energy hires this furnace and chimney apprenticeship. Energieberater*in für Gebäude sits on this record. The company adviser and the home-energy adviser are further records. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.feuerungs-schornsteinbauer",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader option. Construction planning and site work hire this furnace and chimney apprenticeship. Bautechniker*in is not stored separately. Techniker*in für Bau sits on this technician. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.figurenkeramformer",
    "toId": "de-ausbildung-keramiker",
    "strength": 1,
    "reason": "A broader option. Making pottery and other ceramics hires this ceramic-figure apprenticeship. Keramikgestalter*in sits on this potter and on the stored occupation. The records stay separate. The separate potter record is excluded."
  },
  {
    "fromId": "appr.figurenkeramformer",
    "toId": "de-ausbildung-manufakturporzellanmaler",
    "strength": 1,
    "reason": "A broader option. Painting porcelain and ceramics in a manufactory hires this ceramic-figure apprenticeship. Keramikmaler*in and Porzellanmaler*in sit on this painter. Glas- und Porzellanmaler*in is the craft painter and is a separate occupation."
  },
  {
    "fromId": "appr.figurenkeramformer",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Patterns and prototypes hire this ceramic-figure apprenticeship. Modellbauer*in (technisch) sits on this occupation. The ceramic mold-maker record is excluded."
  },
  {
    "fromId": "appr.figurenkeramformer",
    "toId": "de-ausbildung-industriekeramiker-anlagentechnik",
    "strength": 1,
    "reason": "A broader option. Running a ceramic plant hires this ceramic-figure apprenticeship. Keramikanlagenführer*in sits on this occupation. The decoration and model specializations are excluded."
  },
  {
    "fromId": "appr.flachglastechnologe",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. Broader glass production hires this flat-glass apprenticeship. Glashersteller*in sits on this occupation. Glastechnologe*in sits on the stored flat-glass occupation."
  },
  {
    "fromId": "appr.flachglastechnologe",
    "toId": "de-ausbildung-glaser",
    "strength": 1,
    "reason": "A broader option. Installing the glass this trade makes hires this flat-glass apprenticeship. Fenstermonteur*in (Glas) sits on this occupation. The separate glazing record is excluded."
  },
  {
    "fromId": "appr.flachglastechnologe",
    "toId": "de-ausbildung-glasveredler",
    "strength": 1,
    "reason": "A broader option. Finishing glass surfaces hires this flat-glass apprenticeship. Glasoberflächenveredler*in sits on this occupation. The separate glass-polisher record is excluded."
  },
  {
    "fromId": "appr.flachglastechnologe",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Installing glass facades hires this flat-glass apprenticeship. Fassadenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.flachglastechnologe",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Plant machinery hires this flat-glass apprenticeship. Automatisierungstechniker*in sits on this occupation. The separate mechatronics record is excluded."
  },
  {
    "fromId": "appr.flachglastechnologe",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running production machinery hires this flat-glass apprenticeship. Anlagenführer*in sits on this occupation. Skilled glass production is Verfahrensmechaniker*in Glastechnik."
  },
  {
    "fromId": "appr.flechtwerkgestalter",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Furnishing interiors hires this wickerwork apprenticeship. Dekorateur*in (Innenraum) sits on this occupation."
  },
  {
    "fromId": "appr.flechtwerkgestalter",
    "toId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "strength": 1,
    "reason": "A broader option. Restoring furniture hires this wickerwork apprenticeship. No wicker restorer is stored. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.flechtwerkgestalter",
    "toId": "de-ausbildung-textilgestalter-handwerk",
    "strength": 1,
    "reason": "A broader option. Hand textile craft, including weaving, hires this wickerwork apprenticeship. No hand weaver is stored. Textilhandwerker*in sits on this occupation. The industrial weaving record is excluded."
  },
  {
    "fromId": "appr.flechtwerkgestalter",
    "toId": "de-ausbildung-holzspielzeugmacher",
    "strength": 1,
    "reason": "A broader option. Making small wooden goods hires this wickerwork apprenticeship. Holzspielwarenmacher*in sits on this occupation."
  },
  {
    "fromId": "appr.fleischer",
    "toId": "de-ausbildung-fachverkaeufer-lebensmittelhandwerk",
    "strength": 1,
    "reason": "A broader option. Selling at a food-craft counter, including a butcher shop, hires this butchery apprenticeship. No butcher-shop-only seller is stored."
  },
  {
    "fromId": "appr.fleischer",
    "toId": "de-ausbildung-koch",
    "strength": 1,
    "reason": "A broader option. Cooking hires this butchery apprenticeship. Küchenfachkraft sits on this occupation. The separate cook record is excluded."
  },
  {
    "fromId": "appr.fleischer",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Industrial food production hires this butchery apprenticeship. Lebensmitteltechniker*in sits on this occupation. Lebensmitteltechnolog*in is the study occupation and is a different record."
  },
  {
    "fromId": "appr.fleischer",
    "toId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "strength": 1,
    "reason": "A broader option. Restaurant and event catering hire this butchery apprenticeship. Veranstaltungsservicekraft sits on this occupation. No party-service specialist is stored. Cateringmanager*in runs the catering operation and is a different record."
  },
  {
    "fromId": "appr.fleischer",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "strength": 1,
    "reason": "A broader option. Checking food products hires this butchery apprenticeship. Qualitätsprüfer*in sits on this inspector. Official food control stays on Lebensmittelkontrolleur*in. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fleischer",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader option. Buying goods hires this butchery apprenticeship. No meat buyer is stored. Einkaufsassistent*in sits on this record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fleischer",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "A broader option. Official food inspection hires this butchery apprenticeship. Fachassistent*in für Fleischuntersuchung is not stored separately. Amtliche*r Lebensmittelkontrolleur*in sits on this record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-estrichleger",
    "strength": 1,
    "reason": "A broader option. Laying screed, the neighboring floor trade, hires this tiling apprenticeship. Bodenestrichleger*in sits on this occupation."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plastering, the neighboring finishing trade, hires this tiling apprenticeship. Verputzer*in sits on this occupation. The separate plasterer record is excluded."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-naturwerksteinmechaniker",
    "strength": 1,
    "reason": "A broader option. Working natural stone for floors and walls hires this tiling apprenticeship. Natursteinbearbeiter*in sits on this occupation. The separate stonemason record is excluded."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-parkettleger",
    "strength": 1,
    "reason": "A broader option. Laying wood floors hires this tiling apprenticeship. Bodenleger*in (Holz) sits on this occupation. The separate parquet record is excluded. General floor laying is Bodenleger*in."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-bodenleger",
    "strength": 1,
    "reason": "A broader option. Laying floors other than tile hires this tiling apprenticeship. Bodenverleger*in sits on this occupation. Wood floors stay on Parkettleger*in. Screed stays on Estrichleger*in."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this tiling apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-maurer",
    "strength": 1,
    "reason": "A broader option. Masonry, the neighboring structural trade, hires this tiling apprenticeship. The separate bricklayer record is excluded."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-bauwerksabdichter",
    "strength": 1,
    "reason": "A broader option. Waterproofing, including the layers under tile in wet rooms, hires this tiling apprenticeship. Abdichtungstechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Painting, the neighboring finishing trade, hires this tiling apprenticeship. Beschichter*in sits on this occupation."
  },
  {
    "fromId": "appr.fliesen-platten-mosaikleger",
    "toId": "de-ausbildung-ofen-und-luftheizungsbauer",
    "strength": 1,
    "reason": "A broader option. Building tiled stoves and warm-air heating hires this tiling apprenticeship. Ofenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.florist",
    "toId": "de-cleanup2026-zierpflanzengaertner",
    "strength": 1,
    "reason": "A broader option. Growing ornamental plants hires this floristry apprenticeship. Gärtner*in im Zierpflanzenbau sits on this record. Landscape gardening is Garten- und Landschaftsbauer*in, a different record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.florist",
    "toId": "de-cleanup2026-friedhofsgaertner",
    "strength": 1,
    "reason": "A broader option. Cemetery gardening and grave planting hire this floristry apprenticeship. Gärtner*in für Friedhofspflege sits on this record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.florist",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. Retail sales, including a garden center, hire this floristry apprenticeship. No garden-center seller is stored. Einzelhandelskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.florist",
    "toId": "de-ausbildung-gestalter-visuelles-marketing",
    "strength": 1,
    "reason": "A broader option. Shop-window and retail display hire this floristry apprenticeship. Schauwerbegestalter*in sits on this occupation."
  },
  {
    "fromId": "appr.florist",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader option. Buying goods hires this floristry apprenticeship. No flower-wholesale buyer is stored. Einkaufsassistent*in sits on this record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.florist",
    "toId": "de-ausbildung-bestattungsfachkraft",
    "strength": 1,
    "reason": "A broader option. Funeral work, where funeral flowers are part of the service, hires this floristry apprenticeship. No funeral-flower specialist is stored. Bestatter*in sits on this occupation."
  },
  {
    "fromId": "appr.fluggeraetelektroniker",
    "toId": "de-ausbildung-fluggeraetmechaniker",
    "strength": 1,
    "reason": "A broader option. Aircraft mechanics hires this aircraft-electronics apprenticeship. Luftfahrzeugmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.fluggeraetelektroniker",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "strength": 1,
    "reason": "A broader option. Device and systems electronics hire this aircraft-electronics apprenticeship. Geräteelektroniker*in sits on this occupation. The separate device-electronics record is excluded."
  },
  {
    "fromId": "appr.fluggeraetelektroniker",
    "toId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "strength": 1,
    "reason": "A broader option. Industrial automation electronics hire this aircraft-electronics apprenticeship. SPS-Techniker*in sits on this occupation. The separate automation-electronics record is excluded."
  },
  {
    "fromId": "appr.fluggeraetelektroniker",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hires this aircraft-electronics apprenticeship. Automatisierungstechniker*in sits on this occupation. The separate mechatronics record is excluded."
  },
  {
    "fromId": "appr.fluggeraetelektroniker",
    "toId": "de-ausbildung-informationselektroniker",
    "strength": 1,
    "reason": "A broader option. Communications and information electronics hire this aircraft-electronics apprenticeship. Kommunikationselektroniker*in sits on this occupation."
  },
  {
    "fromId": "appr.fluggeraetelektroniker",
    "toId": "http://data.europa.eu/esco/occupation/1c9937fe-5eaa-4f7e-ba31-77e6e7db022c",
    "strength": 1,
    "reason": "A broader option. The aviation technician qualification hires this aircraft-electronics apprenticeship. Fachkraft für Luft- und Raumfahrttechnik sits on this record. Aerodynamik-Ingenieur*in also carries a similar title and is a different occupation. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.fotomedienfachmann-frau",
    "toId": "de-ausbildung-fotograf",
    "strength": 1,
    "reason": "A broader option. Making photographs, including product photography, hires this photo-media apprenticeship. No product photographer is stored. Fotokünstler*in sits on this occupation. The separate photographer record is excluded."
  },
  {
    "fromId": "appr.fotomedienfachmann-frau",
    "toId": "de-ausbildung-mediengestalter-bild-und-ton",
    "strength": 1,
    "reason": "A broader option. Film and video hire this photo-media apprenticeship. Medientechniker*in Bild/Ton sits on this occupation."
  },
  {
    "fromId": "appr.fotomedienfachmann-frau",
    "toId": "de-ausbildung-mediengestalter-digital-und-print",
    "strength": 1,
    "reason": "A broader option. Digital and print design, including image preparation, hires this photo-media apprenticeship. Grafikdesigner*in (Ausbildung) sits on this occupation."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-hochbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. Structural building-site work hires this scaffolding apprenticeship. Hochbauarbeiter*in sits on this occupation."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Roofing, neighboring site work, hires this scaffolding apprenticeship. The separate roofer record is excluded."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-zimmerer",
    "strength": 1,
    "reason": "A broader option. Carpentry, neighboring structural site work, hires this scaffolding apprenticeship. Holzbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade installation, neighboring access and envelope work, hires this scaffolding apprenticeship. Fassadenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "strength": 1,
    "reason": "A broader option. Concrete structural work on the same sites hires this scaffolding apprenticeship. Betonbauer*in sits on this occupation. The separate concrete record is excluded."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-metallbauer",
    "strength": 1,
    "reason": "A broader option. Metal construction, including frames, hires this scaffolding apprenticeship. Metallkonstrukteur*in sits on this occupation. The ornamental metalworker is excluded."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating construction machinery hires this scaffolding apprenticeship. Baumaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "de-ausbildung-fachkraft-veranstaltungstechnik",
    "strength": 1,
    "reason": "A broader option. Event and stage work, including rigging, hires this scaffolding apprenticeship. Bühnentechniker*in sits on this occupation. No separate rigger is stored."
  },
  {
    "fromId": "appr.geruestbauer",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader option. Construction planning and site work hire this scaffolding apprenticeship. Bautechniker*in is not stored separately. Techniker*in für Bau sits on this technician. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-verfahrenstechnologe-metall",
    "strength": 1,
    "reason": "A broader option. Producing and forming metal hires this foundry apprenticeship. Hüttentechniker*in sits on this occupation. Verfahrensmechaniker*in Hüttentechnik is not stored separately."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Patterns and molds for casting hire this foundry apprenticeship. Modellbauer*in (technisch) sits on this occupation."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing cast metal hires this foundry apprenticeship. Materialprüfer*in sits on this occupation. The separate materials-tester record is excluded."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. The broader industrial metal trade hires this foundry apprenticeship. Betriebsmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining cast parts hires this foundry apprenticeship. CNC-Fachkraft sits on this occupation. The separate machining record is excluded."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Tool and mold making hires this foundry apprenticeship. Werkzeugbauer*in sits on this occupation. The separate toolmaker records are excluded."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-oberflaechenbeschichter",
    "strength": 1,
    "reason": "A broader option. Coating metal hires this foundry apprenticeship. Galvaniseur*in sits on this occupation."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-metallbauer",
    "strength": 1,
    "reason": "A broader option. Metal construction hires this foundry apprenticeship. Metallkonstrukteur*in sits on this occupation. The ornamental metalworker is excluded. Artistic metal forming stays on Metallbildner*in."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "de-ausbildung-metallbildner",
    "strength": 1,
    "reason": "A broader option. Artistic metal forming hires this foundry apprenticeship. Metallgestalter*in sits on this occupation. No art founder is stored."
  },
  {
    "fromId": "appr.giessereimechaniker",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "A broader option. Materials and foundry technology hire this foundry apprenticeship. Gießereitechniker*in is not stored separately. Fachkraft für Werkstofftechnik sits on this engineer. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.glas-porzellanmaler",
    "toId": "de-ausbildung-keramiker",
    "strength": 1,
    "reason": "A broader option. Forming porcelain and ceramics hires this glass-and-porcelain painting apprenticeship. Keramikgestalter*in sits on this potter. The separate potter record is excluded."
  },
  {
    "fromId": "appr.glas-porzellanmaler",
    "toId": "de-ausbildung-glasveredler",
    "strength": 1,
    "reason": "A broader option. Finishing glass surfaces hires this glass-and-porcelain painting apprenticeship. Glasoberflächenveredler*in sits on this occupation."
  },
  {
    "fromId": "appr.glas-porzellanmaler",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Engraving, including glass, hires this glass-and-porcelain painting apprenticeship. The stored engraver works in metal, glass, and wood. Glasgraveur*in is excluded."
  },
  {
    "fromId": "appr.glas-porzellanmaler",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Signs and illuminated advertising hire this glass-and-porcelain painting apprenticeship. Werbetechniker*in sits on this maker. The separate sign-maker record is excluded."
  },
  {
    "fromId": "appr.glas-porzellanmaler",
    "toId": "de-ausbildung-medientechnologe-siebdruck",
    "strength": 1,
    "reason": "A broader option. Screen printing hires this glass-and-porcelain painting apprenticeship. Siebdrucker*in sits on this occupation. Artistic printmaking is Druckgrafiker*in, and textile screen printing is a different record."
  },
  {
    "fromId": "appr.glas-porzellanmaler",
    "toId": "de-ausbildung-gestalter-visuelles-marketing",
    "strength": 1,
    "reason": "A broader option. Shop-window and retail display hire this glass-and-porcelain painting apprenticeship. Schauwerbegestalter*in sits on this occupation."
  },
  {
    "fromId": "appr.glas-porzellanmaler",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Painting buildings and surfaces hires this glass-and-porcelain painting apprenticeship. Beschichter*in sits on this occupation. Church and facade painters are not stored separately."
  },
  {
    "fromId": "appr.glasapparatebauer",
    "toId": "de-ausbildung-glasblaeser",
    "strength": 1,
    "reason": "A broader option. Craft glass forming hires this glass-apparatus apprenticeship. Glasmacher*in (Blastechnik) sits on this blower. Industrial glass making stays on Glasmacher*in."
  },
  {
    "fromId": "appr.glasapparatebauer",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hires this glass-apparatus apprenticeship. Feinmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.glasapparatebauer",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. Industrial glass production hires this glass-apparatus apprenticeship. Glashersteller*in sits on this occupation."
  },
  {
    "fromId": "appr.glasapparatebauer",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Maintaining workshop and plant machinery hires this glass-apparatus apprenticeship. Betriebsmechaniker*in sits on this occupation. Plant piping is Anlagenmechaniker*in, a different record."
  },
  {
    "fromId": "appr.glasapparatebauer",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Optical glass hires this glass-apparatus apprenticeship. Glasoptiker*in sits on this occupation."
  },
  {
    "fromId": "appr.glasapparatebauer",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing glass and other materials hires this glass-apparatus apprenticeship. Materialprüfer*in sits on this occupation. The separate materials-tester record is excluded."
  },
  {
    "fromId": "appr.glasapparatebauer",
    "toId": "de-ausbildung-flachglastechnologe",
    "strength": 1,
    "reason": "A broader option. Glass technology hires this glass-apparatus apprenticeship. No glass technician is stored separately. Glastechnologe*in sits on this flat-glass occupation."
  },
  {
    "fromId": "appr.glasblaeser",
    "toId": "de-ausbildung-glasapparatebauer",
    "strength": 1,
    "reason": "A broader option. Scientific and laboratory glass hires this glass-blowing apprenticeship. Laborglasbläser*in sits on this occupation."
  },
  {
    "fromId": "appr.glasblaeser",
    "toId": "de-ausbildung-glasveredler",
    "strength": 1,
    "reason": "A broader option. Finishing a formed glass piece hires this glass-blowing apprenticeship. Glasoberflächenveredler*in sits on this occupation."
  },
  {
    "fromId": "appr.glasblaeser",
    "toId": "de-ausbildung-glasmacher",
    "strength": 1,
    "reason": "A broader option. Industrial glass production hires this glass-blowing apprenticeship. Glasmacher*in (Blastechnik) already sits on this blower, so the industrial record is the separate target. Industrieglasmacher*in sits there."
  },
  {
    "fromId": "appr.glasblaeser",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Precious-metal work with flame and heat hires this glass-blowing apprenticeship. Goldschmied*in and Silberschmied*in sit on this occupation."
  },
  {
    "fromId": "appr.glasblaeser",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Signs and illuminated advertising hire this glass-blowing apprenticeship. Werbetechniker*in sits on this maker. Leuchtröhrenglasbläser*in is excluded."
  },
  {
    "fromId": "appr.glasblaeser",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. Industrial glass production hires this glass-blowing apprenticeship. Glashersteller*in sits on this occupation."
  },
  {
    "fromId": "appr.glasblaeser",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Patterns and molds used to form glass hire this glass-blowing apprenticeship. Modellbauer*in (technisch) sits on this occupation. The separate model-maker record is excluded. Architectural models are a different record."
  },
  {
    "fromId": "appr.glaser",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Installing glass facades hires this glazing apprenticeship. Fassadenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.glaser",
    "toId": "de-ausbildung-flachglastechnologe",
    "strength": 1,
    "reason": "A broader option. Producing and processing flat glass hires this glazing apprenticeship. Glastechnologe*in sits on this occupation."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. The modern industrial glass process hires this glass-making apprenticeship. Glashersteller*in sits on this occupation."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-glasblaeser",
    "strength": 1,
    "reason": "A broader option. Craft glass forming hires this glass-making apprenticeship. Glasmacher*in (Blastechnik) sits on this blower, so the industrial record stays the stored training occupation."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-glasveredler",
    "strength": 1,
    "reason": "A broader option. Finishing glass surfaces hires this glass-making apprenticeship. Glasoberflächenveredler*in sits on this occupation."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-flachglastechnologe",
    "strength": 1,
    "reason": "A broader option. Flat glass hires this glass-making apprenticeship. No glass technician is stored separately. Glastechnologe*in sits on this occupation, so the technician suggestion is the same link."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-glasapparatebauer",
    "strength": 1,
    "reason": "A broader option. Scientific and laboratory glass hires this glass-making apprenticeship. Laborglasbläser*in sits on this occupation."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running production plant hires this glass-making apprenticeship. Anlagenführer*in sits on this occupation. Skilled glass production stays on Verfahrensmechaniker*in Glastechnik."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Maintaining glass-plant machinery hires this glass-making apprenticeship. Betriebsmechaniker*in sits on this occupation. Plant piping is Anlagenmechaniker*in, a different record."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing glass and other materials hires this glass-making apprenticeship. Materialprüfer*in sits on this occupation. The separate materials-tester record is excluded."
  },
  {
    "fromId": "appr.glasmacher",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Processing plastics and rubber hires this glass-making apprenticeship. The former process-mechanic title is this occupation. Kunststofftechniker*in sits here."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-glas-porzellanmaler",
    "strength": 1,
    "reason": "A broader option. Painting on glass hires this glass-finishing apprenticeship. Porzellanmaler*in sits on this painter and also on the factory porcelain painter, which is not a second target."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Engraving as a related finish hires this glass-finishing apprenticeship. The stored engraver works in metal, glass, and wood. Glasgraveur*in is excluded."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-glaser",
    "strength": 1,
    "reason": "A broader option. Building glazing hires this glass-finishing apprenticeship. Verglasungstechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-flachglastechnologe",
    "strength": 1,
    "reason": "A broader option. Flat-glass production and processing hire this glass-finishing apprenticeship. Glastechnologe*in sits on this occupation."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-glasmacher",
    "strength": 1,
    "reason": "A broader option. Industrial glass production hires this glass-finishing apprenticeship. Industrieglasmacher*in sits on this occupation. Craft blowing stays on Glasbläser*in."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Signs and illuminated advertising hire this glass-finishing apprenticeship. Werbetechniker*in sits on this maker. The separate sign-maker record is excluded."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-medientechnologe-siebdruck",
    "strength": 1,
    "reason": "A broader option. Screen printing on glass and other surfaces hires this glass-finishing apprenticeship. Siebdrucker*in sits on this occupation. Artistic printmaking is Druckgrafiker*in, a different record."
  },
  {
    "fromId": "appr.glasveredler",
    "toId": "de-ausbildung-gestalter-visuelles-marketing",
    "strength": 1,
    "reason": "A broader option. Shop-window and retail display hire this glass-finishing apprenticeship. Schauwerbegestalter*in sits on this occupation."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Precious-metal work hires this engraving apprenticeship. Goldschmied*in and Silberschmied*in sit on this one occupation, so the two suggestions are one link."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-metallbildner",
    "strength": 1,
    "reason": "A broader option. Shaped artistic metalwork, including chasing, hires this engraving apprenticeship. No chaser is stored. Metallgestalter*in sits on this occupation."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hires this engraving apprenticeship. Feinmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Dies, stamps, and molds hire this engraving apprenticeship. Werkzeugbauer*in sits on this occupation. The separate toolmaker records are excluded."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining by cutting rather than decorative engraving hires this engraving apprenticeship. CNC-Fachkraft sits on this occupation. The engraving-machine operator is excluded."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-uhrmacher",
    "strength": 1,
    "reason": "A broader option. Watchmaking hires this engraving apprenticeship. Uhrenmechaniker*in sits on this occupation. The separate watchmaker record is excluded."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Engraved signs and illuminated advertising hire this engraving apprenticeship. Werbetechniker*in sits on this maker. The separate sign-maker record is excluded."
  },
  {
    "fromId": "appr.graveur",
    "toId": "de-ausbildung-edelsteinschleifer",
    "strength": 1,
    "reason": "A broader option. Cutting gemstones hires this engraving apprenticeship. Schmucksteinschleifer*in sits on this occupation."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "de-ausbildung-binnenschiffer",
    "strength": 1,
    "reason": "A broader option. Inland navigation hires this harbor-boat apprenticeship. Flussschiffer*in sits on this occupation. That apprenticeship already advances to Binnenschifffahrtskapitän*in, so the captain is not a second link."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "http://data.europa.eu/esco/occupation/3a3fac9d-323e-4ba6-989b-0e1d44e113cc",
    "strength": 1,
    "reason": "A broader option. Seagoing ships hire this harbor-boat apprenticeship for combined deck and technical work. Matrose*in sits on this record. The engine-room mechanic with the same title is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "de-ausbildung-fachkraft-hafenlogistik",
    "strength": 1,
    "reason": "A broader option. Cargo handling in the same harbor hires this harbor-boat apprenticeship. Hafenlogistiker*in sits on this occupation."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse handling on land hires this harbor-boat apprenticeship. Lagerfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "de-ausbildung-schifffahrtskaufmann",
    "strength": 1,
    "reason": "A broader option. The shipping office hires this harbor-boat apprenticeship. Reedereikaufmann/frau sits on this occupation. Forwarding is a different clerk."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "de-ausbildung-wasserbauer",
    "strength": 1,
    "reason": "A broader option. Waterway and harbor construction hire this harbor-boat apprenticeship. Gewässerbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "de-ausbildung-berufskraftfahrer",
    "strength": 1,
    "reason": "A broader option. Driving freight on the road hires this harbor-boat apprenticeship. LKW-Fahrer*in sits on this occupation."
  },
  {
    "fromId": "appr.hafenschiffer",
    "toId": "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    "strength": 1,
    "reason": "A broader option. Operating harbor cranes hires this harbor-boat apprenticeship. Hafenkranführer*in sits on this operator. Baumaschinenführer*in sits on Baugeräteführer*in, who runs construction plant and is a different occupation. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-maurer",
    "strength": 1,
    "reason": "A broader option. Masonry hires this structural-building apprenticeship. The separate bricklayer record is excluded."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "strength": 1,
    "reason": "A broader option. Concrete structural work hires this structural-building apprenticeship. Betonbauer*in sits on this occupation. The separate concrete record is excluded."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-zimmerer",
    "strength": 1,
    "reason": "A broader option. Timber structures hire this structural-building apprenticeship. Holzbauer*in sits on this occupation. The separate carpenter record is excluded."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plastering hires this structural-building apprenticeship. Verputzer*in sits on this occupation. The separate plasterer record is excluded."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this structural-building apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Roofing hires this structural-building apprenticeship. The separate roofer record is excluded."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. Civil-engineering site work hires this structural-building apprenticeship. Erdbautechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating construction machinery hires this structural-building apprenticeship. Baumaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "strength": 1,
    "reason": "A broader option. Site supervision hires this structural-building apprenticeship. Polier*in Hochbau is not stored. Bauingenieurtechniker*in also carries Bauleiter*in and is the separate technician link. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.hochbaufacharbeiter",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader option. Construction planning hires this structural-building apprenticeship. Bautechniker*in is not stored separately. Techniker*in für Bau sits on this technician. This record also carries Bauleiter*in and is not the site-supervisor link. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-ausbildung-zimmerer",
    "strength": 1,
    "reason": "A broader option. Timber structures hire this wood-and-building-protection apprenticeship. Holzbauer*in sits on this occupation. The separate carpenter record is excluded."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this wood-and-building-protection apprenticeship. Schreiner*in sits on this occupation. The separate joiner record is excluded."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Roofing hires this wood-and-building-protection apprenticeship. The separate roofer record is excluded."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Coating surfaces hires this wood-and-building-protection apprenticeship. Beschichter*in sits on this occupation."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-ausbildung-bauwerksabdichter",
    "strength": 1,
    "reason": "A broader option. Waterproofing hires this wood-and-building-protection apprenticeship. Abdichtungstechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this wood-and-building-protection apprenticeship. WDVS-Monteur*in sits on this specialist. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-ausbildung-holzbearbeitungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining wood in production hires this wood-and-building-protection apprenticeship. Holzmaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "de-ausbildung-schaedlingsbekaempfer",
    "strength": 1,
    "reason": "A broader option. Pest control hires this wood-and-building-protection apprenticeship. Kammerjäger*in sits on this occupation. The separate pest-control record is excluded."
  },
  {
    "fromId": "appr.holz-bautenschuetzer",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader option. Construction planning hires this wood-and-building-protection apprenticeship. Bautechniker*in is not stored separately. Techniker*in für Bau sits on this technician. Holzbautechniker*in is timber construction and is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.holzbildhauer",
    "toId": "de-ausbildung-steinmetz-und-steinbildhauer",
    "strength": 1,
    "reason": "A broader option. Carving in stone hires this wood-sculpture apprenticeship. Steinbildhauer*in also sits on Bildhauer*in, the study occupation, which is not this link. The separate stonemason record is excluded."
  },
  {
    "fromId": "appr.holzbildhauer",
    "toId": "de-ausbildung-drechsler",
    "strength": 1,
    "reason": "A broader option. Turning wood hires this wood-sculpture apprenticeship. Holzdrechsler*in sits on this occupation. The separate turner record is excluded."
  },
  {
    "fromId": "appr.holzbildhauer",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Furniture and interior woodwork hire this wood-sculpture apprenticeship. Schreiner*in sits on this occupation. The separate joiner record is excluded."
  },
  {
    "fromId": "appr.holzbildhauer",
    "toId": "de-ausbildung-holzspielzeugmacher",
    "strength": 1,
    "reason": "A broader option. Small shaped wooden goods hire this wood-sculpture apprenticeship. Holzspielwarenmacher*in sits on this occupation."
  },
  {
    "fromId": "appr.holzbildhauer",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Making musical instruments hires this wood-sculpture apprenticeship. Musikinstrumentenbauer*in sits on this maker. Individual instrument families stay separate records. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.holzbildhauer",
    "toId": "de-ausbildung-vergolder",
    "strength": 1,
    "reason": "A broader option. Gilding carved wood hires this wood-sculpture apprenticeship. Vergoldungstechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.holzbildhauer",
    "toId": "de-ausbildung-buehnenmaler-plastiker",
    "strength": 1,
    "reason": "A broader option. Stage sculpture and scenery hire this wood-sculpture apprenticeship. No separate theater sculptor is stored. Bühnenbildmaler*in sits on this occupation. Prop making is Requisitenbauer*in, a different record."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Furniture and interior woodwork hire this wooden-toy apprenticeship. Schreiner*in sits on this occupation. The separate joiner record is excluded."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-ausbildung-drechsler",
    "strength": 1,
    "reason": "A broader option. Turning wood hires this wooden-toy apprenticeship. Holzdrechsler*in sits on this occupation. The separate turner record is excluded."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-ausbildung-holzbildhauer",
    "strength": 1,
    "reason": "A broader option. Carved wood hires this wooden-toy apprenticeship. Holzschnitzer*in sits on this occupation."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-ausbildung-holzbearbeitungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining wood in production hires this wooden-toy apprenticeship. Holzmaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Patterns and prototypes hire this wooden-toy apprenticeship. Modellbauer*in (technisch) sits on this occupation. The separate model-maker record is excluded. Architectural models are a different record."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-cleanup2026-instrumentenbauer",
    "strength": 1,
    "reason": "A broader option. Making musical instruments hires this wooden-toy apprenticeship. Musikinstrumentenbauer*in sits on this maker. Stringed instruments are Geigenbauer*in, a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-ausbildung-flechtwerkgestalter",
    "strength": 1,
    "reason": "A broader option. Woven small goods hire this wooden-toy apprenticeship. Korbmacher*in sits on this occupation."
  },
  {
    "fromId": "appr.holzspielzeugmacher",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. Retail sales hire this wooden-toy apprenticeship. No toy seller is stored. Einzelhandelskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.hoerakustiker",
    "toId": "de-ausbildung-augenoptiker",
    "strength": 1,
    "reason": "A broader option. Dispensing optics hires this hearing-aid apprenticeship. The stored title is Optiker*in. Augenoptiker*in also sits on Optometrist*in, who examines eyes and is not this link."
  },
  {
    "fromId": "appr.hoerakustiker",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hires this hearing-aid apprenticeship. Feinmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.hoerakustiker",
    "toId": "de-cleanup2026-medizintechniker",
    "strength": 1,
    "reason": "A broader option. Servicing medical devices hires this hearing-aid apprenticeship. Medizinprodukte-Techniker*in and Medizintechnische*r Servicetechniker*in sit on this one technician. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.hoerakustiker",
    "toId": "de-ausbildung-kaufmann-frau-gesundheitswesen",
    "strength": 1,
    "reason": "A broader option. Health-service administration hires this hearing-aid apprenticeship. Gesundheitskaufmann/frau sits on this occupation."
  },
  {
    "fromId": "appr.hoerakustiker",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader option. Advising on medical devices hires this hearing-aid apprenticeship. No medical-supply shop adviser is stored. Medizinprodukteberater*in sits on this adviser. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-ausbildung-isolierfacharbeiter",
    "strength": 1,
    "reason": "A broader option. Building insulation hires this industrial-insulation apprenticeship. Isolierer*in sits on this occupation. The three-year building insulator is Wärme-, Kälte- und Schallschutzisolierer*in, a different record."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "strength": 1,
    "reason": "A broader option. Heating, plumbing, and ventilation hire this industrial-insulation apprenticeship. SHK-Anlagenmechaniker*in sits on this mechanic. Industrial piping is Anlagenmechaniker*in, a different record."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-ausbildung-anlagenmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial plant and pipe systems hire this industrial-insulation apprenticeship. Rohrleitungsbauer*in sits on this mechanic. Buried infrastructure lines are a separate record."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this industrial-insulation apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this industrial-insulation apprenticeship. WDVS-Monteur*in sits on this specialist. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Roofing hires this industrial-insulation apprenticeship. The separate roofer record is excluded."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-ausbildung-metallbauer",
    "strength": 1,
    "reason": "A broader option. Metal construction around insulated plant hires this industrial-insulation apprenticeship. Metallkonstrukteur*in sits on this occupation. The ornamental metalworker is excluded."
  },
  {
    "fromId": "appr.industrie-isolierer",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader option. Advice on insulation and building energy hires this industrial-insulation apprenticeship. Energieberater*in für Wohngebäude is a different record and already advances here. Advice for companies and municipalities is another record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-keramiker",
    "strength": 1,
    "reason": "A broader option. Craft ceramics hire this industrial-ceramics apprenticeship. Keramikgestalter*in sits on this potter. The separate potter record is excluded."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "strength": 1,
    "reason": "A broader option. Industrial mineral processing hires this industrial-ceramics apprenticeship. Steinbruchtechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. Industrial glass hires this industrial-ceramics apprenticeship. Glashersteller*in sits on this occupation."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing materials hires this industrial-ceramics apprenticeship. Materialprüfer*in sits on this occupation. Werkstoffprüfer*in Keramik sits on Prüftechnolog*in Keramik, a separate link. The separate materials-tester record is excluded."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-prueftechnologe-keramik",
    "strength": 1,
    "reason": "A broader option. Testing ceramics hires this industrial-ceramics apprenticeship. Werkstoffprüfer*in Keramik sits on this inspector. The general materials tester is a separate link."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-baustoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing building materials hires this industrial-ceramics apprenticeship. Werkstoffprüfer*in Baustoffe sits on this occupation."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Running a chemical plant hires this industrial-ceramics apprenticeship. Anlagenfahrer*in Chemie sits on this occupation."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Maintaining production machinery hires this industrial-ceramics apprenticeship. Betriebsmechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.industriekeramiker-anlagentechnik",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Patterns and molds hire this industrial-ceramics apprenticeship. Modellbauer*in (technisch) sits on this occupation. The ceramic mold-maker record is excluded."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-ausbildung-industrie-isolierer",
    "strength": 1,
    "reason": "A broader option. Industrial and high-temperature insulation hire this building-insulation apprenticeship. Wärmeisolierer*in sits on this occupation."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this building-insulation apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this building-insulation apprenticeship. WDVS-Monteur*in sits on this specialist. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Roofing hires this building-insulation apprenticeship. The separate roofer record is excluded."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-ausbildung-hochbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. Structural building-site work hires this building-insulation apprenticeship. Hochbauarbeiter*in sits on this occupation."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-ausbildung-bauwerksabdichter",
    "strength": 1,
    "reason": "A broader option. Waterproofing hires this building-insulation apprenticeship. Abdichtungstechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Coating surfaces hires this building-insulation apprenticeship. Beschichter*in sits on this occupation."
  },
  {
    "fromId": "appr.isolierfacharbeiter",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "strength": 1,
    "reason": "A broader option. Heating, plumbing, and ventilation hire this building-insulation apprenticeship. SHK-Anlagenmechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.justizfachangestellter",
    "toId": "de-ausbildung-rechtsanwaltsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Law-firm clerkship hires this justice apprenticeship. Paralegal assistant sits on this occupation, so the legal-department clerk is the same link. The separate paralegal records are excluded. The head of a legal department is a different occupation."
  },
  {
    "fromId": "appr.justizfachangestellter",
    "toId": "de-ausbildung-notarfachangestellter",
    "strength": 1,
    "reason": "A broader option. A notary's office hires this justice apprenticeship. Urkundenfachangestellte*r sits on this occupation and is the notary deed clerk. The combined law-and-notary clerk is a different record."
  },
  {
    "fromId": "appr.justizfachangestellter",
    "toId": "de-cleanup2026-justizfachwirt",
    "strength": 1,
    "reason": "A broader option. Court-office administration hires this justice apprenticeship. No Geschäftsstellenverwalter*in is stored. Justizfachwirt*in is the further qualification for that work. The notary deed clerk is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.justizfachangestellter",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Public-administration clerkship hires this justice apprenticeship. Behördenangestellte*r sits on this occupation."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-rohrleitungsbauer",
    "strength": 1,
    "reason": "A broader option. Laying buried pipelines hires this sewer-construction apprenticeship. This occupation is the civil pipeline builder. Rohrleitungsbauer*in (Abwasser) already sits on the training occupation. Rohrleitungsbauer*in as a bare title sits on the plant mechanic and is industrial work."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. General civil-engineering site work hires this sewer-construction apprenticeship. Sewer construction is a specialization beside this two-year occupation."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Road building hires this sewer-construction apprenticeship. The separate road-builder record is excluded."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "strength": 1,
    "reason": "A broader option. Wastewater treatment hires this sewer-construction apprenticeship. Abwassertechniker*in sits on this occupation. It is the former Fachkraft für Abwassertechnik. Sewer inspection is a different record."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "strength": 1,
    "reason": "A broader option. Drinking-water supply hires this sewer-construction apprenticeship. Wasserversorger*in sits on this occupation. It is the former Fachkraft für Wasserversorgungstechnik."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "strength": 1,
    "reason": "A broader option. Sewer inspection and rehabilitation hire this sewer-construction apprenticeship. This occupation is the former Fachkraft für Rohr-, Kanal- und Industrieservice. Kanalinspektor*in sits only on the excluded wastewater technician."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-brunnenbauer",
    "strength": 1,
    "reason": "A broader option. Well construction hires this sewer-construction apprenticeship. Brunnenbauer*in also sits on the drilling operator, which is a different record."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-spezialtiefbauer",
    "strength": 1,
    "reason": "A broader option. Specialist civil engineering hires this sewer-construction apprenticeship. Tiefbau-Spezialist*in sits on this occupation."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-gleisbauer",
    "strength": 1,
    "reason": "A broader option. Railway-track construction hires this sewer-construction apprenticeship. The separate track-building records are excluded."
  },
  {
    "fromId": "appr.kanalbauer",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating construction machinery hires this sewer-construction apprenticeship. Baumaschinenführer*in sits on this occupation. The construction-equipment mechanic is a different record."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A broader option. Running IT projects hires this digitalization apprenticeship. No separate IT project coordinator is stored. IT-Projektleiter*in sits on this manager. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader option. Business analysis hires this digitalization apprenticeship. Organisationsentwickler*in sits on this analyst and is not a second target. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "strength": 1,
    "reason": "A broader option. Process management hires this digitalization apprenticeship. Berater*in für Geschäftsprozesse sits on this manager. IT-Prozessmanager*in already sits on the training occupation, so this is the separate process-manager record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "de-cleanup2026-product-owner",
    "strength": 1,
    "reason": "A broader option. Product ownership hires this digitalization apprenticeship. Digital Product Owner sits on this record. The AI product owner is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this digitalization apprenticeship. ICT-ERP-Berater*in sits on this consultant, so the ERP adviser is the same link. No CRM consultant is stored. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "de-ausbildung-kaufmann-frau-it-system-management",
    "strength": 1,
    "reason": "A broader option. Commercial IT work, including systems sales, hires this digitalization apprenticeship. Systemvertrieb IT sits on this occupation. The IT account manager is excluded, so there is no second sales-manager link."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "http://data.europa.eu/esco/occupation/586fe133-1987-41f4-b89a-f39d4bc58e1e",
    "strength": 1,
    "reason": "A broader option. Running an online shop hires this digitalization apprenticeship. The e-commerce clerk is a different record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.kaufmann-frau-digitalisierungsmanagement",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader option. Data analysis hires this digitalization apprenticeship. Business-Datenanalyst*in sits on this analyst. The specialist data-analyst records belong to other domains. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.keramiker",
    "toId": "de-ausbildung-glas-porzellanmaler",
    "strength": 1,
    "reason": "A broader option. Painting porcelain and glass hires this ceramics apprenticeship. Porzellanmaler*in also sits on the manufactory porcelain painter, which is a different record."
  },
  {
    "fromId": "appr.keramiker",
    "toId": "de-ausbildung-industriekeramiker-anlagentechnik",
    "strength": 1,
    "reason": "A broader option. Industrial ceramic plant work hires this ceramics apprenticeship. Keramikanlagenführer*in sits on this occupation. This industrial apprenticeship already links to the craft ceramicist. The process, decoration, and model records are excluded, and those apprenticeships are deprecated."
  },
  {
    "fromId": "appr.kerzenhersteller-wachsbildner",
    "toId": "de-ausbildung-gestalter-visuelles-marketing",
    "strength": 1,
    "reason": "A broader option. Shop-window and retail display hire this candle and wax apprenticeship. Schauwerbegestalter*in sits on this occupation. A general decorator is not stored as its own role."
  },
  {
    "fromId": "appr.klempner",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "strength": 1,
    "reason": "A broader option. Sanitary, heating, and ventilation fitting hire this sheet-metal apprenticeship. Installateur*in und Heizungsbauer*in sits on this mechanic. No separate gas, ventilation, or service fitter is stored. The heating and ventilation technician is a different record."
  },
  {
    "fromId": "appr.klempner",
    "toId": "de-cleanup2026-solartechniker",
    "strength": 1,
    "reason": "A broader option. Installing photovoltaic systems hires this sheet-metal apprenticeship. Photovoltaikmonteur*in sits on this record. The service technician and the planning technician are not second targets. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.klempner",
    "toId": "de-ausbildung-anlagenmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial plant and pipe fitting hire this sheet-metal apprenticeship. Rohrleitungsbauer*in sits on this mechanic. No industrial sheet-metal worker is stored. Buried pipeline construction is Leitungsbauer*in für Infrastrukturtechnik and is a different record."
  },
  {
    "fromId": "appr.klempner",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Metal facade installation hires this sheet-metal apprenticeship. Fassadenbauer*in sits on this occupation. The excluded roofer also carries this name."
  },
  {
    "fromId": "appr.klempner",
    "toId": "de-ausbildung-metallbauer",
    "strength": 1,
    "reason": "A broader option. Metal construction hires this sheet-metal apprenticeship. Stahlbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.kunststoff-kautschuktechnologe",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production machinery hires this plastics apprenticeship. No plastics-only operator is stored. Produktionsmaschinenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.kunststoff-kautschuktechnologe",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing, including plastics, hires this plastics apprenticeship. The excluded materials-testing record is unused. Construction-materials testing and ceramic testing are different records."
  },
  {
    "fromId": "appr.kunststoff-kautschuktechnologe",
    "toId": "de-ausbildung-reifen-und-vulkanisationstechniker",
    "strength": 1,
    "reason": "A broader option. Tire building and vulcanizing hire this plastics and rubber apprenticeship. Vulkanisationstechniker*in and Reifenmechaniker*in sit on this occupation. The separate vulcanizer and tire-fitter records are excluded."
  },
  {
    "fromId": "appr.lacklaborant",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. A general chemistry laboratory hires this paint-laboratory apprenticeship."
  },
  {
    "fromId": "appr.lacklaborant",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Running a chemical plant hires this paint-laboratory apprenticeship. Paint production hires both laboratory and plant staff."
  },
  {
    "fromId": "appr.lacklaborant",
    "toId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "strength": 1,
    "reason": "A broader option. Industrial coating hires this paint-laboratory apprenticeship. Beschichtungstechniker*in sits on this occupation. The galvanic surface coater is a different record."
  },
  {
    "fromId": "appr.lacklaborant",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing, including coatings, hires this paint-laboratory apprenticeship. The excluded materials-testing record is unused. Construction-materials testing and ceramic testing are different records."
  },
  {
    "fromId": "appr.lacklaborant",
    "toId": "de-ausbildung-produktionsfachkraft-chemie",
    "strength": 1,
    "reason": "A broader option. Chemical production, including paints and pigments, hires this paint-laboratory apprenticeship. No paint-only production worker is stored. Chemieanlagenführer*in sits on this occupation."
  },
  {
    "fromId": "appr.rohrleitungsbauer",
    "toId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "strength": 1,
    "reason": "A broader option. Pipe-network service and repair hire this pipeline-construction apprenticeship. Rohrnetztechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.rohrleitungsbauer",
    "toId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "strength": 1,
    "reason": "A broader option. Overhead and power-line fitting hire this pipeline-construction apprenticeship. Freileitungsmonteur*in and Stromleitungsmonteur*in sit on this electrician. Cable fitters are excluded. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.rohrleitungsbauer",
    "toId": "de-cleanup2026-breitband-glasfasernetztechniker",
    "strength": 1,
    "reason": "A broader option. Fibre and broadband networks hire this pipeline-construction apprenticeship. Glasfasermonteur*in sits on this technician. The fibre installer is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.rohrleitungsbauer",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "strength": 1,
    "reason": "A broader option. Drinking-water supply hires this pipeline-construction apprenticeship. Wasserversorger*in sits on this occupation. It is the former Fachkraft für Wasserversorgungstechnik."
  },
  {
    "fromId": "appr.rohrleitungsbauer",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. General civil-engineering site work hires this pipeline-construction apprenticeship. Pipeline construction is a specialization beside this two-year occupation."
  },
  {
    "fromId": "appr.eisenbahner-betriebsdienst-lokfuehrer-transport",
    "toId": "de-cleanup2026-strassenbahnfahrer",
    "strength": 1,
    "reason": "A broader option. Driving trams hires this train-driver apprenticeship. Tramfahrer*in sits on this driver. The tram inspector that also carries a driver title is excluded. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.eisenbahner-betriebsdienst-lokfuehrer-transport",
    "toId": "de-ausbildung-eisenbahner-zugverkehrssteuerung",
    "strength": 1,
    "reason": "A broader option. Railway traffic control hires this train-driver apprenticeship. Fahrdienstleiter*in and Zugdisponent*in sit on this occupation. The separate train-dispatcher record is not a second target."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-fahrzeuglackierer",
    "strength": 1,
    "reason": "A broader option. Vehicle painting hires this building-painter apprenticeship. Autolackierer*in sits on this occupation. This vehicle painter already links to the building painter."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "strength": 1,
    "reason": "A broader option. Industrial coating hires this building-painter apprenticeship. No industrial painter is stored under that name. Oberflächenbeschichter*in (Technik) sits on this occupation. The galvanic surface coater is a different record."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plastering hires this building-painter apprenticeship. The separate plasterer record is excluded."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this building-painter apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-bodenleger",
    "strength": 1,
    "reason": "A broader option. Laying floors hires this building-painter apprenticeship. Bodenverleger*in sits on this occupation. The parquet layer carries wood flooring and is a different record."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this building-painter apprenticeship. WDVS-Monteur*in sits on this specialist. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. Building protection hires this building-painter apprenticeship. Bautenschutztechniker*in sits on this occupation. No concrete-repair worker is stored. The two-year building-protection worker is a different record."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration and furnishing hire this building-painter apprenticeship."
  },
  {
    "fromId": "appr.maler-und-lackierer",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Sign and illuminated-advertising work hires this building-painter apprenticeship. The separate sign-maker record is excluded."
  },
  {
    "fromId": "appr.manufakturporzellanmaler",
    "toId": "de-ausbildung-glas-porzellanmaler",
    "strength": 1,
    "reason": "A broader option. Painting glass and porcelain hires this manufactory porcelain painter. Glasgestalter*in sits on this painter. Glasmaler*in as a bare title sits on the excluded ceramicist."
  },
  {
    "fromId": "appr.massschuhmacher",
    "toId": "de-ausbildung-orthopaedieschuhmacher",
    "strength": 1,
    "reason": "A broader option. Orthopedic shoemaking hires this bespoke-shoe apprenticeship. The stored bespoke-shoe occupation only notes this trade as closely related. Gesundheitsschuhmacher*in sits on this occupation."
  },
  {
    "fromId": "appr.massschuhmacher",
    "toId": "de-ausbildung-schuhfertiger",
    "strength": 1,
    "reason": "A broader option. Industrial shoe production hires this bespoke-shoe apprenticeship. Schuhmacher*in (industriell) sits on this occupation."
  },
  {
    "fromId": "appr.massschuhmacher",
    "toId": "de-ausbildung-fachkraft-lederverarbeitung",
    "strength": 1,
    "reason": "A broader option. Leather processing hires this bespoke-shoe apprenticeship. Lederwarenmacher*in sits on this occupation. The saddler also carries this name and is not this link."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "strength": 1,
    "reason": "A broader option. Concrete structural work hires this masonry apprenticeship. The separate concrete record is excluded."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-feuerungs-schornsteinbauer",
    "strength": 1,
    "reason": "A broader option. Building furnaces and chimneys hires this masonry apprenticeship. Schornsteinbauer*in sits on this occupation. The chimney sweep is a different record."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-ofen-und-luftheizungsbauer",
    "strength": 1,
    "reason": "A broader option. Building stoves and warm-air heating hires this masonry apprenticeship."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "strength": 1,
    "reason": "A broader option. Tiling hires this masonry apprenticeship. Fliesenleger*in and Plattenleger*in sit on this occupation."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-estrichleger",
    "strength": 1,
    "reason": "A broader option. Laying screed hires this masonry apprenticeship. A related screed name sits on the floor layer, which is a different record."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plastering hires this masonry apprenticeship. The separate plasterer record is excluded."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this masonry apprenticeship. Trockenbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-ausbildung-betonfertigteilbauer",
    "strength": 1,
    "reason": "A broader option. Precast concrete hires this masonry apprenticeship. Fertigteilbauer*in sits on this occupation."
  },
  {
    "fromId": "appr.maurer",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this masonry apprenticeship. WDVS-Monteur*in sits on this specialist. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.reifen-und-vulkanisationstechniker",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Rubber processing hires this tire and vulcanization apprenticeship. No rubber-lining worker is stored. Gummitechnologe*in sits on this technologist."
  },
  {
    "fromId": "appr.reifen-und-vulkanisationstechniker",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "strength": 1,
    "reason": "A broader option. Vehicle workshop service hires this tire and vulcanization apprenticeship. Kfz-Mechatroniker*in sits on this mechanic. The vehicle technician is a different record."
  },
  {
    "fromId": "appr.reifen-und-vulkanisationstechniker",
    "toId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "strength": 1,
    "reason": "A broader option. Advising on vehicle parts hires this tire and vulcanization apprenticeship. No tire salesperson is stored. The car-sales clerk is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.medientechnologe-druckverarbeitung",
    "toId": "de-ausbildung-buchbinder",
    "strength": 1,
    "reason": "A broader option. Craft bookbinding hires this print-finishing apprenticeship. Buchbinder*in (industriell) already sits on the stored occupation. Druckveredler*in sits on this bookbinder."
  },
  {
    "fromId": "appr.medientechnologe-druckverarbeitung",
    "toId": "de-ausbildung-packmitteltechnologe",
    "strength": 1,
    "reason": "A broader option. Packaging production hires this print-finishing apprenticeship. Kartonagenhersteller*in and Verpackungsmitteltechnolog*in sit on this occupation, so folding-box and packaging-mechanic work are this link."
  },
  {
    "fromId": "appr.medientechnologe-druckverarbeitung",
    "toId": "de-ausbildung-medientechnologe-druck",
    "strength": 1,
    "reason": "A broader option. Printing hires this print-finishing apprenticeship. Drucker*in and Offsetdrucker*in sit on this occupation."
  },
  {
    "fromId": "appr.medientechnologe-druckverarbeitung",
    "toId": "de-ausbildung-medientechnologe-siebdruck",
    "strength": 1,
    "reason": "A broader option. Screen printing hires this print-finishing apprenticeship. Siebdrucker*in sits on this occupation. The textile screen printer is a different record."
  },
  {
    "fromId": "appr.medizinischer-fachangestellter",
    "toId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "strength": 1,
    "reason": "A broader option. Dental practice work hires this medical-assistant apprenticeship. Zahnarzthelfer*in sits on this occupation. Excluded dental-assistant records are unused."
  },
  {
    "fromId": "appr.medizinischer-fachangestellter",
    "toId": "de-ausbildung-tiermedizinische-fachangestellte",
    "strength": 1,
    "reason": "A broader option. Veterinary practice work hires this medical-assistant apprenticeship. Excluded veterinary-assistant records are unused."
  },
  {
    "fromId": "appr.medizinischer-fachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409",
    "strength": 1,
    "reason": "A broader option. Clinical coding hires this medical-assistant apprenticeship. Medizinische*r Kodierer*in and Diagnosekodierer*in sit on this coder. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.medizinischer-fachangestellter",
    "toId": "de-ausbildung-kaufmann-frau-gesundheitswesen",
    "strength": 1,
    "reason": "A broader option. Health-service administration hires this medical-assistant apprenticeship. No practice-billing clerk, ward secretary, or admissions clerk is stored. Medizinische Verwaltungsfachkraft sits on this clerk."
  },
  {
    "fromId": "appr.medizinischer-fachangestellter",
    "toId": "de-ausbildung-sozialversicherungsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Statutory social-insurance administration hires this medical-assistant apprenticeship. Sozialversicherungsfachkraft sits on this occupation."
  },
  {
    "fromId": "appr.medizinischer-fachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "strength": 1,
    "reason": "A broader option. Assistance on clinical studies hires this medical-assistant apprenticeship. Klinische Forschungsassistent*in sits on this assistant. Medizinische Fachangestellte is also an alternate title here. The catalog role is seniority 1."
  },
  {
    "fromId": "appr.metall-und-glockengiesser",
    "toId": "de-ausbildung-giessereimechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial moulding and casting hire this bell-founder apprenticeship. Metallgießer*in sits on this mechanic. Gießer*in also sits on the stored bell founder."
  },
  {
    "fromId": "appr.metall-und-glockengiesser",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Technical pattern making hires this bell-founder apprenticeship. Modellbauer*in (technisch) and Prototypenbauer*in sit on this occupation. The foundry model maker sits on the excluded foundry worker."
  },
  {
    "fromId": "appr.metall-und-glockengiesser",
    "toId": "de-ausbildung-metallbildner",
    "strength": 1,
    "reason": "A broader option. Shaping metal by hand and machine hires this bell-founder apprenticeship. Metallgestalter*in sits on this occupation."
  },
  {
    "fromId": "appr.metall-und-glockengiesser",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Precious-metal work hires this bell-founder apprenticeship. Goldschmied*in and Silberschmied*in sit on this occupation."
  },
  {
    "fromId": "appr.metall-und-glockengiesser",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this bell-founder apprenticeship. No separate metal-testing specialization is stored. The ESCO materials tester is excluded."
  },
  {
    "fromId": "appr.metallbildner",
    "toId": "de-ausbildung-metallbauer",
    "strength": 1,
    "reason": "A broader option. Structural metalwork hires this metal-forming apprenticeship. Stahlbauer*in and Metallkonstrukteur*in sit on this builder."
  },
  {
    "fromId": "appr.metallbildner",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Engraving hires this metal-forming apprenticeship. Metallgraveur*in sits on this engraver."
  },
  {
    "fromId": "appr.metallbildner",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Precious-metal work hires this metal-forming apprenticeship. Goldschmied*in and Silberschmied*in sit on this occupation."
  },
  {
    "fromId": "appr.metallbildner",
    "toId": "de-ausbildung-metall-und-glockengiesser",
    "strength": 1,
    "reason": "A broader option. Casting bells and other metal hires this metal-forming apprenticeship. Gießer*in and Glockengießer*in sit on this occupation."
  },
  {
    "fromId": "appr.metallbildner",
    "toId": "de-ausbildung-giessereimechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial foundry work hires this metal-forming apprenticeship. Metallgießer*in sits on this mechanic."
  },
  {
    "fromId": "appr.mikrotechnologe",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "strength": 1,
    "reason": "A broader option. Electronic devices and systems hire this microtechnology apprenticeship. Geräteelektroniker*in and Systemelektroniker*in sit on this occupation."
  },
  {
    "fromId": "appr.mikrotechnologe",
    "toId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "strength": 1,
    "reason": "A broader option. Automation electronics hire this microtechnology apprenticeship. Automatisierungstechniker*in and SPS-Techniker*in sit on this occupation."
  },
  {
    "fromId": "appr.mikrotechnologe",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hires this microtechnology apprenticeship. Elektromechaniker*in sits on this occupation."
  },
  {
    "fromId": "appr.mikrotechnologe",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hires this microtechnology apprenticeship. Feinwerkmechaniker*in (nah verwandt) also sits on the precision-tool mechanic, which is a different record."
  },
  {
    "fromId": "appr.mikrotechnologe",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this microtechnology apprenticeship. No separate electronics-quality role is stored. The ESCO materials tester is excluded."
  },
  {
    "fromId": "appr.milchtechnologe",
    "toId": "de-ausbildung-milchwirtschaftlicher-laborant",
    "strength": 1,
    "reason": "A broader option. The dairy laboratory hires this dairy-technology apprenticeship. Milchlaborant*in and Milchanalytiker*in sit on this laboratory occupation."
  },
  {
    "fromId": "appr.milchtechnologe",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production machinery hires this dairy-technology apprenticeship. No food-only machine operator is stored."
  },
  {
    "fromId": "appr.milchtechnologe",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Food production hires this dairy-technology apprenticeship. Lebensmitteltechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.milchtechnologe",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "strength": 1,
    "reason": "A broader option. Food inspection hires this dairy-technology apprenticeship. Qualitätsprüfer*in and Lebensmittelproduktprüfer*in sit on this inspector. No separate food-quality clerk is stored. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.milchwirtschaftlicher-laborant",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. A general chemistry laboratory hires this dairy-laboratory apprenticeship."
  },
  {
    "fromId": "appr.milchwirtschaftlicher-laborant",
    "toId": "de-ausbildung-biologielaborant",
    "strength": 1,
    "reason": "A broader option. A biology laboratory hires this dairy-laboratory apprenticeship."
  },
  {
    "fromId": "appr.milchwirtschaftlicher-laborant",
    "toId": "de-ausbildung-milchtechnologe",
    "strength": 1,
    "reason": "A broader option. Dairy production hires this dairy-laboratory apprenticeship. Molkereifachkraft and Milchverarbeiter*in sit on this occupation, so dairy plant work is this link."
  },
  {
    "fromId": "appr.milchwirtschaftlicher-laborant",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "strength": 1,
    "reason": "A broader option. Food inspection hires this dairy-laboratory apprenticeship. Qualitätsprüfer*in and Lebensmittelproduktprüfer*in sit on this inspector. No separate food-quality clerk is stored. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.modist",
    "toId": "de-ausbildung-massschneider",
    "strength": 1,
    "reason": "A broader option. Bespoke tailoring hires this millinery apprenticeship. Damenschneider*in and Herrenschneider*in sit on this tailor."
  },
  {
    "fromId": "appr.modist",
    "toId": "de-ausbildung-aenderungsschneider",
    "strength": 1,
    "reason": "A broader option. Alterations hire this millinery apprenticeship. The excluded alteration tailor is unused."
  },
  {
    "fromId": "appr.modist",
    "toId": "de-ausbildung-textil-und-modenaeher",
    "strength": 1,
    "reason": "A broader option. Industrial garment sewing hires this millinery apprenticeship. Näher*in and Textilnäher*in sit on this occupation. The sample garment sewer is excluded."
  },
  {
    "fromId": "appr.modist",
    "toId": "http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98",
    "strength": 1,
    "reason": "A broader option. Making costumes for theatre and film hires this millinery apprenticeship. Kostümbildner*in is the costume designer, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.musikfachhaendler",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. General retail hires this music-retail apprenticeship. Einzelhandelskaufmann/frau sits on this clerk. The two-year shop assistant carries the same name as a basic qualification and is a different record."
  },
  {
    "fromId": "appr.musikfachhaendler",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "strength": 1,
    "reason": "A broader option. Wholesale and foreign trade hire this music-retail apprenticeship. Großhandelskaufmann/frau and Außenhandelskaufmann/frau sit on this occupation."
  },
  {
    "fromId": "appr.musikfachhaendler",
    "toId": "de-ausbildung-buchhaendler",
    "strength": 1,
    "reason": "A broader option. Book retail hires this music-retail apprenticeship. Sortimentsbuchhändler*in sits on this bookseller. Musikalienhändler*in already sits on the stored music dealer."
  },
  {
    "fromId": "appr.musikfachhaendler",
    "toId": "de-ausbildung-kaufmann-frau-e-commerce",
    "strength": 1,
    "reason": "A broader option. Online retail hires this music-retail apprenticeship. Onlinehandelskaufmann/frau and E-Commerce Fachkraft sit on this clerk. The E-Commerce manager is a different record."
  },
  {
    "fromId": "appr.musikfachhaendler",
    "toId": "de-ausbildung-veranstaltungskaufmann",
    "strength": 1,
    "reason": "A broader option. Event commerce, including concerts and ticket sales, hires this music-retail apprenticeship. Eventkaufmann/frau and Veranstaltungsmanager*in sit on this occupation."
  },
  {
    "fromId": "appr.musikfachhaendler",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "strength": 1,
    "reason": "A broader option. Office administration hires this music-retail apprenticeship. No music-publisher, label, or concert-agency clerk is stored."
  },
  {
    "fromId": "appr.naturwerksteinmechaniker",
    "toId": "de-ausbildung-steinmetz-und-steinbildhauer",
    "strength": 1,
    "reason": "A broader option. Craft stonemasonry and stone carving hire this natural-stone apprenticeship. Steinmetz*in (Handwerk) and Steinbildhauer*in sit on this occupation. Steinmetz*in (industriell) already sits on the stored stone mechanic."
  },
  {
    "fromId": "appr.naturwerksteinmechaniker",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "strength": 1,
    "reason": "A broader option. Laying tiles and stone slabs hires this natural-stone apprenticeship. Fliesenleger*in and Plattenleger*in sit on this occupation. No natural-stone setter is stored. The facade installer is a different record."
  },
  {
    "fromId": "appr.naturwerksteinmechaniker",
    "toId": "de-ausbildung-werksteinhersteller",
    "strength": 1,
    "reason": "A broader option. Cast stone and artificial stone hire this natural-stone apprenticeship. Kunststeinfertiger*in and Betonfertigteilhersteller*in sit on this maker. The terrazzo setter is excluded. The structural precast-concrete builder is a different record."
  },
  {
    "fromId": "appr.naturwerksteinmechaniker",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Road building, including stone paving, hires this natural-stone apprenticeship. Asphaltbauer*in sits on this builder. Pflasterer*in sits on the excluded road-builder duplicate."
  },
  {
    "fromId": "appr.notarfachangestellter",
    "toId": "de-ausbildung-rechtsanwaltsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Law-office work hires this notary-clerk apprenticeship. ReFa and Kanzleifachangestellte*r sit on this clerk. Paralegal assistant sits on this clerk in the English titles. The excluded law-clerk duplicate is unused."
  },
  {
    "fromId": "appr.notarfachangestellter",
    "toId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "strength": 1,
    "reason": "A broader option. The combined law and notary office hires this notary-clerk apprenticeship. ReNo-Fachangestellte*r sits on this clerk."
  },
  {
    "fromId": "appr.notarfachangestellter",
    "toId": "de-ausbildung-justizfachangestellter",
    "strength": 1,
    "reason": "A broader option. Court administration hires this notary-clerk apprenticeship. Justizsekretär*in and Gerichtsfachangestellte*r sit on this clerk. This justice clerk already links to the notary clerk."
  },
  {
    "fromId": "appr.notarfachangestellter",
    "toId": "de-ausbildung-immobilienkaufmann-frau",
    "strength": 1,
    "reason": "A broader option. Property work hires this notary-clerk apprenticeship. Immobilienfachkraft and Immobilienverwalter*in sit on this clerk. Conveyancing is a neighboring path from the notary office."
  },
  {
    "fromId": "appr.notarfachangestellter",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Public administration hires this notary-clerk apprenticeship. Verwaltungsmitarbeiter*in and Behördenangestellte*r sit on this clerk."
  },
  {
    "fromId": "appr.notarfachangestellter",
    "toId": "de-cleanup2026-immobilienfinanzierungsberater",
    "strength": 1,
    "reason": "A broader option. Property-finance advice hires this notary-clerk apprenticeship. Baufinanzierungsberater*in and Hypothekenberater*in sit on this advisor. The bank clerk is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.oberflaechenbeschichter",
    "toId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "strength": 1,
    "reason": "A broader option. Industrial paint and powder coating hire this surface-coating apprenticeship. Oberflächenbeschichter*in (Technik) sits on this mechanic. Beschichtungstechniker*in also sits on the stored galvanic coater."
  },
  {
    "fromId": "appr.oberflaechenbeschichter",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production machinery hires this surface-coating apprenticeship. Anlagenführer*in sits on this operator. No surface-treatment-only operator is stored."
  },
  {
    "fromId": "appr.oberflaechenbeschichter",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing, including coatings, hires this surface-coating apprenticeship. The ESCO materials tester is excluded. Construction-materials testing and ceramic testing are different records."
  },
  {
    "fromId": "appr.augenoptiker",
    "toId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "strength": 1,
    "reason": "A broader option. Workshop lens making hires this dispensing-optician apprenticeship. Brillenfertiger*in and Optikfertigungstechniker*in sit on this occupation."
  },
  {
    "fromId": "appr.augenoptiker",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Precision optics hire this dispensing-optician apprenticeship. Optiktechniker*in and Glasoptiker*in sit on this occupation. This precision optician already links to the dispensing optician."
  },
  {
    "fromId": "appr.augenoptiker",
    "toId": "de-ausbildung-hoerakustiker",
    "strength": 1,
    "reason": "A broader option. Hearing-aid fitting hires this dispensing-optician apprenticeship. Audiotechniker*in sits on this acoustician and is not consumer-electronics work."
  },
  {
    "fromId": "appr.orthopaedieschuhmacher",
    "toId": "de-ausbildung-orthopaedietechnik-mechaniker",
    "strength": 1,
    "reason": "A broader option. Orthopedic devices hire this orthopedic-shoe apprenticeship. Orthopädietechniker*in and Prothesenbauer*in sit on this mechanic. The excluded orthopedic technician is unused."
  },
  {
    "fromId": "appr.orthopaedieschuhmacher",
    "toId": "de-ausbildung-massschuhmacher",
    "strength": 1,
    "reason": "A broader option. Bespoke shoes hire this orthopedic-shoe apprenticeship. Schuhmacher*in (Maßarbeit) sits on this shoemaker. This bespoke shoemaker already links to the orthopedic shoemaker."
  },
  {
    "fromId": "appr.orthopaedieschuhmacher",
    "toId": "de-ausbildung-schuhfertiger",
    "strength": 1,
    "reason": "A broader option. Industrial shoe production hires this orthopedic-shoe apprenticeship."
  },
  {
    "fromId": "appr.orthopaedieschuhmacher",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader option. Advising on medical devices hires this orthopedic-shoe apprenticeship. No medical-supply salesperson is stored. Medizinprodukteberater*in sits on this advisor. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.orthopaedietechnik-mechaniker",
    "toId": "de-ausbildung-orthopaedieschuhmacher",
    "strength": 1,
    "reason": "A broader option. Orthopedic footwear hires this orthopedic-device apprenticeship. Gesundheitsschuhmacher*in and Orthopädieschuhtechniker*in sit on this shoemaker."
  },
  {
    "fromId": "appr.orthopaedietechnik-mechaniker",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this orthopedic-device apprenticeship. Feinwerkmechaniker*in (nah verwandt) also sits on the precision-tool mechanic, which is a different record."
  },
  {
    "fromId": "appr.orthopaedietechnik-mechaniker",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing hires this orthopedic-device apprenticeship. Kunststofftechniker*in sits on this technologist. No medical-device plastics specialist is stored."
  },
  {
    "fromId": "appr.orthopaedietechnik-mechaniker",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader option. Advising on medical devices, in trade and manufacturer service, hires this orthopedic-device apprenticeship. No medical-supply salesperson or aid advisor is stored. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.packmitteltechnologe",
    "toId": "de-ausbildung-medientechnologe-druckverarbeitung",
    "strength": 1,
    "reason": "A broader option. Print finishing hires this packaging apprenticeship. Buchbinder*in (industriell) and Weiterverarbeitungstechniker*in sit on this occupation. This print finisher already links to the packaging technologist."
  },
  {
    "fromId": "appr.packmitteltechnologe",
    "toId": "de-ausbildung-medientechnologe-druck",
    "strength": 1,
    "reason": "A broader option. Printing packaging hires this packaging apprenticeship. Drucker*in and Offsetdrucker*in sit on this occupation."
  },
  {
    "fromId": "appr.packmitteltechnologe",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production machinery hires this packaging apprenticeship. Anlagenführer*in sits on this operator. No packaging-only operator is stored. The corrugated-board operator is excluded."
  },
  {
    "fromId": "appr.packmitteltechnologe",
    "toId": "de-ausbildung-papiertechnologe",
    "strength": 1,
    "reason": "A broader option. Papermaking hires this packaging apprenticeship. Papiermacher*in and Papiermaschinenführer*in sit on this occupation. Board converting stays with the stored packaging technologist. The paper engineer is a different record."
  },
  {
    "fromId": "appr.papiertechnologe",
    "toId": "de-ausbildung-packmitteltechnologe",
    "strength": 1,
    "reason": "A broader option. Packaging production hires this paper apprenticeship. Verpackungsmitteltechnolog*in and Kartonagenhersteller*in sit on this occupation, so packaging mechanics and board converting are this link. This packaging technologist already links to the paper technologist."
  },
  {
    "fromId": "appr.papiertechnologe",
    "toId": "de-ausbildung-medientechnologe-druckverarbeitung",
    "strength": 1,
    "reason": "A broader option. Print finishing hires this paper apprenticeship. Buchbinder*in (industriell) and Weiterverarbeitungstechniker*in sit on this occupation."
  },
  {
    "fromId": "appr.papiertechnologe",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. A chemistry laboratory, including paper-mill testing, hires this paper apprenticeship."
  },
  {
    "fromId": "appr.papiertechnologe",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing, including film, hires this paper apprenticeship. Kunststofftechniker*in sits on this technologist. No film or composite-packaging specialist is stored."
  },
  {
    "fromId": "appr.parkettleger",
    "toId": "de-ausbildung-bodenleger",
    "strength": 1,
    "reason": "A broader option. Other floor coverings hire this parquet apprenticeship. Bodenverleger*in sits on this layer. Bodenleger*in (Holz) already sits on the stored parquet layer. Estrichleger*in (verwandt) also sits here and is not the screed link."
  },
  {
    "fromId": "appr.parkettleger",
    "toId": "de-ausbildung-estrichleger",
    "strength": 1,
    "reason": "A broader option. Laying screed hires this parquet apprenticeship. Bodenestrichleger*in sits on this layer. A related screed name sits on the floor layer, which is a different record."
  },
  {
    "fromId": "appr.parkettleger",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this parquet apprenticeship. Schreiner*in and Möbeltischler*in sit on this joiner. No usable stair builder is stored."
  },
  {
    "fromId": "appr.parkettleger",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration hires this parquet apprenticeship. Innenausstatter*in sits on this decorator."
  },
  {
    "fromId": "appr.parkettleger",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this parquet apprenticeship. Trockenbauer*in sits on this fitter."
  },
  {
    "fromId": "appr.parkettleger",
    "toId": "de-ausbildung-holzmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial wood products, including finished flooring, hire this parquet apprenticeship. Holztechniker*in sits on this mechanic. No parquet-production specialist is stored."
  },
  {
    "fromId": "appr.patentanwaltsfachangestellter",
    "toId": "de-ausbildung-rechtsanwaltsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Law-office work hires this patent-clerk apprenticeship. ReFa and Kanzleifachangestellte*r sit on this clerk. Paralegal assistant sits on this clerk in the English titles. The excluded law-clerk duplicate is unused."
  },
  {
    "fromId": "appr.patentanwaltsfachangestellter",
    "toId": "de-ausbildung-notarfachangestellter",
    "strength": 1,
    "reason": "A broader option. A notary office hires this patent-clerk apprenticeship. Notariatsfachangestellte*r sits on this clerk."
  },
  {
    "fromId": "appr.patentanwaltsfachangestellter",
    "toId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "strength": 1,
    "reason": "A broader option. The combined law and notary office hires this patent-clerk apprenticeship. ReNo-Fachangestellte*r sits on this clerk."
  },
  {
    "fromId": "appr.patentanwaltsfachangestellter",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "strength": 1,
    "reason": "A broader option. Office administration hires this patent-clerk apprenticeship. Bürokaufmann/frau sits on this clerk."
  },
  {
    "fromId": "appr.pferdewirt",
    "toId": "de-ausbildung-landwirt",
    "strength": 1,
    "reason": "A broader option. Farming hires this horse-management apprenticeship. Landwirtschaftliche Fachkraft sits on this farmer. No horse-only farm occupation is stored."
  },
  {
    "fromId": "appr.pferdewirt",
    "toId": "de-ausbildung-tierpfleger",
    "strength": 1,
    "reason": "A broader option. Caring for other animals hires this horse-management apprenticeship. Zoo-Tierpfleger*in sits on this keeper. Horse care already sits on the stored horse manager as Pferdepfleger*in. Excluded animal-keeper records are unused."
  },
  {
    "fromId": "appr.pflanzentechnologe",
    "toId": "de-ausbildung-biologielaborant",
    "strength": 1,
    "reason": "A broader option. A biology laboratory hires this plant-technology apprenticeship. Pflanzenlaborant*in already sits on the stored plant technologist."
  },
  {
    "fromId": "appr.pflanzentechnologe",
    "toId": "de-cleanup2026-zierpflanzengaertner",
    "strength": 1,
    "reason": "A broader option. Ornamental-plant production hires this plant-technology apprenticeship. Gärtner*in im Zierpflanzenbau sits on this gardener. The landscape gardener is a different record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.pflanzentechnologe",
    "toId": "de-cleanup2026-gemuesebauer",
    "strength": 1,
    "reason": "A broader option. Vegetable production hires this plant-technology apprenticeship. Gemüsegärtner*in sits on this grower. The landscape gardener is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.pflanzentechnologe",
    "toId": "de-ausbildung-landwirt",
    "strength": 1,
    "reason": "A broader option. Farming hires this plant-technology apprenticeship. Landwirtschaftliche Fachkraft sits on this farmer."
  },
  {
    "fromId": "appr.pflanzentechnologe",
    "toId": "de-ausbildung-fachkraft-agrarservice",
    "strength": 1,
    "reason": "A broader option. Agricultural services hire this plant-technology apprenticeship."
  },
  {
    "fromId": "appr.pharmazeutisch-kaufmaennischer-angestellter",
    "toId": "de-ausbildung-kaufmann-frau-gesundheitswesen",
    "strength": 1,
    "reason": "A broader option. Health-service administration hires this pharmacy-clerk apprenticeship. Medizinische Verwaltungsfachkraft sits on this clerk."
  },
  {
    "fromId": "appr.pharmazeutisch-kaufmaennischer-angestellter",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse logistics hire this pharmacy-clerk apprenticeship. Lagerfachkraft sits on this specialist. No pharmaceutical-only warehouse role is stored. The forklift driver that also carries this name is a different record."
  },
  {
    "fromId": "appr.pharmazeutisch-kaufmaennischer-angestellter",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "strength": 1,
    "reason": "A broader option. Office administration hires this pharmacy-clerk apprenticeship. Bürokaufmann/frau sits on this clerk."
  },
  {
    "fromId": "appr.physiklaborant",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this physics-laboratory apprenticeship. The ESCO materials tester is excluded. Construction-materials testing and ceramic testing are different records."
  },
  {
    "fromId": "appr.physiklaborant",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. A chemistry laboratory hires this physics-laboratory apprenticeship."
  },
  {
    "fromId": "appr.physiklaborant",
    "toId": "de-ausbildung-mikrotechnologe",
    "strength": 1,
    "reason": "A broader option. Microtechnology and semiconductor production hire this physics-laboratory apprenticeship. Halbleitertechniker*in sits on this technologist, so cleanroom semiconductor work is this link. The semiconductor processor is excluded."
  },
  {
    "fromId": "appr.physiklaborant",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this physics-laboratory apprenticeship. Feinwerkmechaniker*in (nah verwandt) also sits on the precision-tool mechanic, which is a different record."
  },
  {
    "fromId": "appr.physiklaborant",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "strength": 1,
    "reason": "A broader option. Electronic devices and systems hire this physics-laboratory apprenticeship. Geräteelektroniker*in and Systemelektroniker*in sit on this occupation."
  },
  {
    "fromId": "appr.physiklaborant",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Precision optics hire this physics-laboratory apprenticeship. Optiktechniker*in and Glasoptiker*in sit on this occupation."
  },
  {
    "fromId": "appr.physiklaborant",
    "toId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "strength": 1,
    "reason": "A broader option. Measurement and calibration hire this physics-laboratory apprenticeship. Messtechniker*in sits on this technician. The energy-measurement technician and the watchmaker are different records. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.polster-und-dekorationsnaeher",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration hires this upholstery-sewing apprenticeship. Innenausstatter*in sits on this decorator. Raumausstatter-Näher*in already sits on the stored upholstery sewer."
  },
  {
    "fromId": "appr.polster-und-dekorationsnaeher",
    "toId": "de-ausbildung-polsterer",
    "strength": 1,
    "reason": "A broader option. Furniture upholstery hires this upholstery-sewing apprenticeship. Möbelpolsterer*in sits on this upholsterer."
  },
  {
    "fromId": "appr.polster-und-dekorationsnaeher",
    "toId": "de-ausbildung-sattler",
    "strength": 1,
    "reason": "A broader option. Saddlery and leather upholstery hire this upholstery-sewing apprenticeship. Lederwarenmacher*in sits on this saddler. No vehicle upholsterer is stored. The leather-processing specialist also carries that name and is not this link."
  },
  {
    "fromId": "appr.polster-und-dekorationsnaeher",
    "toId": "de-ausbildung-textil-und-modenaeher",
    "strength": 1,
    "reason": "A broader option. Industrial garment sewing hires this upholstery-sewing apprenticeship. Näher*in and Textilnäher*in sit on this occupation. The sample garment sewer is excluded."
  },
  {
    "fromId": "appr.polster-und-dekorationsnaeher",
    "toId": "de-ausbildung-aenderungsschneider",
    "strength": 1,
    "reason": "A broader option. Alterations hire this upholstery-sewing apprenticeship. The excluded alteration tailor is unused."
  },
  {
    "fromId": "appr.polster-und-dekorationsnaeher",
    "toId": "http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98",
    "strength": 1,
    "reason": "A broader option. Making costumes for theatre and film hires this upholstery-sewing apprenticeship. Kostümbildner*in is the costume designer, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.polsterer",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration hires this upholstery apprenticeship. Innenausstatter*in sits on this decorator."
  },
  {
    "fromId": "appr.polsterer",
    "toId": "de-ausbildung-sattler",
    "strength": 1,
    "reason": "A broader option. Saddlery and leather upholstery, including vehicle interiors, hire this upholstery apprenticeship. Lederwarenmacher*in sits on this saddler. No vehicle interior fitter is stored. The leather-processing specialist also carries that name and is not this link."
  },
  {
    "fromId": "appr.polsterer",
    "toId": "de-ausbildung-polster-und-dekorationsnaeher",
    "strength": 1,
    "reason": "A broader option. Sewing upholstery and soft furnishings hires this upholstery apprenticeship. Dekorationsnäher*in sits on this sewer. This sewer already links to the upholsterer."
  },
  {
    "fromId": "appr.produktgestalter-textil",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "strength": 1,
    "reason": "A broader option. Running textile machines, including weaving, hires this textile-design apprenticeship. Textilmaschinenführer*in and Webereimechaniker*in sit on this mechanic. No knitting specialist is stored. The textile mechanic on the braid-machine operator is excluded."
  },
  {
    "fromId": "appr.produktgestalter-textil",
    "toId": "de-ausbildung-textillaborant",
    "strength": 1,
    "reason": "A broader option. A textile laboratory hires this textile-design apprenticeship. Textilprüfer*in (Labor) sits on this laboratory occupation. The textile product inspector is a different record."
  },
  {
    "fromId": "appr.produktgestalter-textil",
    "toId": "de-ausbildung-produktveredler-textil",
    "strength": 1,
    "reason": "A broader option. Textile finishing hires this textile-design apprenticeship. Textilveredler*in and Appreturtechniker*in sit on this finisher."
  },
  {
    "fromId": "appr.produktgestalter-textil",
    "toId": "de-ausbildung-textil-und-modenaeher",
    "strength": 1,
    "reason": "A broader option. Industrial garment sewing hires this textile-design apprenticeship. Näher*in sits on this occupation. The sample garment sewer is excluded."
  },
  {
    "fromId": "appr.produktgestalter-textil",
    "toId": "de-ausbildung-massschneider",
    "strength": 1,
    "reason": "A broader option. Bespoke tailoring hires this textile-design apprenticeship. Damenschneider*in and Herrenschneider*in sit on this tailor."
  },
  {
    "fromId": "appr.produktgestalter-textil",
    "toId": "de-ausbildung-textil-und-modeschneider",
    "strength": 1,
    "reason": "A broader option. Fashion tailoring and garment patterns hire this textile-design apprenticeship. Schneider*in and Modeschneider*in sit on this tailor. The clothing pattern cutter is excluded."
  },
  {
    "fromId": "appr.produktgestalter-textil",
    "toId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "strength": 1,
    "reason": "A broader option. Textile printing hires this textile-design apprenticeship. Siebdrucktechniker*in and Textildrucker*in sit on this technician. The screen-printing apprenticeship is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.produktionsfachkraft-chemie",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Running a chemical plant hires this chemical-production apprenticeship. Anlagenfahrer*in Chemie sits on this plant operator."
  },
  {
    "fromId": "appr.produktionsfachkraft-chemie",
    "toId": "de-ausbildung-pharmakant",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical production hires this chemical-production apprenticeship. Pharmatechniker*in and Arzneimittelhersteller*in sit on this operator."
  },
  {
    "fromId": "appr.produktionsfachkraft-chemie",
    "toId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "strength": 1,
    "reason": "A broader option. Industrial coating hires this chemical-production apprenticeship. Oberflächenbeschichter*in (Technik) sits on this mechanic. The galvanic surface coater is a different record."
  },
  {
    "fromId": "appr.produktionsfachkraft-chemie",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics and rubber processing hire this chemical-production apprenticeship. Kunststofftechniker*in sits on this technologist."
  },
  {
    "fromId": "appr.produktionsfachkraft-chemie",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse logistics hire this chemical-production apprenticeship. Lagerfachkraft sits on this specialist. No hazardous-goods warehouse role is stored. The hazardous-goods inspector is excluded."
  },
  {
    "fromId": "appr.produktionsfachkraft-chemie",
    "toId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "strength": 1,
    "reason": "A broader option. Process control and automation hire this chemical-production apprenticeship. SPS-Techniker*in sits on this electrician. The instrumentation technician is excluded."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "de-ausbildung-industriekeramiker-anlagentechnik",
    "strength": 1,
    "reason": "A broader option. Industrial ceramic plant work hires this ceramic-testing apprenticeship. Keramikanlagenführer*in sits on this ceramicist. The decoration and model ceramicist records are excluded."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. General materials testing hires this ceramic-testing apprenticeship. Materialprüfer*in sits on this tester. Werkstoffprüfer*in Keramik already sits on the stored ceramic tester. The ESCO materials tester is excluded."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "de-ausbildung-baustoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing building materials hires this ceramic-testing apprenticeship. Werkstoffprüfer*in Baustoffe sits on this tester."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. A chemistry laboratory hires this ceramic-testing apprenticeship."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "de-ausbildung-physiklaborant",
    "strength": 1,
    "reason": "A broader option. A physics laboratory hires this ceramic-testing apprenticeship. Physiktechniker*in sits on this laboratory occupation."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "strength": 1,
    "reason": "A broader option. Processing stone and mineral raw materials hires this ceramic-testing apprenticeship. Steinbruchtechniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. Industrial glass production hires this ceramic-testing apprenticeship. Glashersteller*in sits on this mechanic. The flat-glass technologist and the glass finisher are different records."
  },
  {
    "fromId": "appr.prueftechnologe-keramik",
    "toId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "strength": 1,
    "reason": "A broader option. Measurement and calibration hire this ceramic-testing apprenticeship. Messtechniker*in sits on this technician. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-rechtsanwaltsfachangestellter",
    "strength": 1,
    "reason": "A broader option. A law office hires this combined law and notary apprenticeship. ReFa and Kanzleifachangestellte*r sit on this clerk. Paralegal assistant sits on this clerk in the English titles."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-notarfachangestellter",
    "strength": 1,
    "reason": "A broader option. A notary office hires this combined law and notary apprenticeship. Notariatsfachangestellte*r sits on this clerk."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-patentanwaltsfachangestellter",
    "strength": 1,
    "reason": "A broader option. A patent office hires this combined law and notary apprenticeship. Patentsachbearbeiter*in sits on this clerk. This patent clerk already links to the combined law and notary clerk."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-justizfachangestellter",
    "strength": 1,
    "reason": "A broader option. Court administration hires this combined law and notary apprenticeship. Justizsekretär*in sits on this clerk."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-steuerfachangestellter",
    "strength": 1,
    "reason": "A broader option. A tax office hires this combined law and notary apprenticeship. Steuerfachkraft sits on this clerk."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Public administration hires this combined law and notary apprenticeship. Verwaltungsmitarbeiter*in sits on this clerk."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/50a66df6-c141-4b4a-937a-d3bc55737ae3",
    "strength": 1,
    "reason": "A broader option. Debt collection hires this combined law and notary apprenticeship. Inkasso-Rechtsanwaltsassistent*in sits on the excluded law-clerk duplicate. The catalog role is seniority 1."
  },
  {
    "fromId": "appr.rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen",
    "strength": 1,
    "reason": "A broader option. Insurance administration hires this combined law and notary apprenticeship. Versicherungskaufmann/frau sits on this clerk. No legal-expenses specialist is stored. The excluded insurance clerk is unused."
  },
  {
    "fromId": "appr.rechtsanwaltsfachangestellter",
    "toId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "strength": 1,
    "reason": "A broader option. The combined law and notary office hires this law-clerk apprenticeship. ReNo-Fachangestellte*r sits on this clerk."
  },
  {
    "fromId": "appr.rechtsanwaltsfachangestellter",
    "toId": "de-ausbildung-notarfachangestellter",
    "strength": 1,
    "reason": "A broader option. A notary office hires this law-clerk apprenticeship. Notariatsfachangestellte*r sits on this clerk. This notary clerk already links to the law clerk."
  },
  {
    "fromId": "appr.rechtsanwaltsfachangestellter",
    "toId": "de-ausbildung-patentanwaltsfachangestellter",
    "strength": 1,
    "reason": "A broader option. A patent office hires this law-clerk apprenticeship. Patentsachbearbeiter*in sits on this clerk. This patent clerk already links to the law clerk."
  },
  {
    "fromId": "appr.rechtsanwaltsfachangestellter",
    "toId": "de-ausbildung-justizfachangestellter",
    "strength": 1,
    "reason": "A broader option. Court administration hires this law-clerk apprenticeship. Justizsekretär*in sits on this clerk. This justice clerk already links to the law clerk."
  },
  {
    "fromId": "appr.rechtsanwaltsfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/50a66df6-c141-4b4a-937a-d3bc55737ae3",
    "strength": 1,
    "reason": "A broader option. Debt collection hires this law-clerk apprenticeship. Inkasso-Rechtsanwaltsassistent*in sits on the excluded law-clerk duplicate. The catalog role is seniority 1."
  },
  {
    "fromId": "appr.rechtsanwaltsfachangestellter",
    "toId": "de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen",
    "strength": 1,
    "reason": "A broader option. Insurance administration, including legal-expenses and claims desks, hires this law-clerk apprenticeship. Versicherungskaufmann/frau sits on this clerk. The loss adjuster is a different record. The claims administrator sits on the excluded insurance clerk."
  },
  {
    "fromId": "appr.revierjaeger",
    "toId": "de-ausbildung-forstwirt",
    "strength": 1,
    "reason": "A broader option. Forestry hires this hunting apprenticeship. Waldarbeiter*in and Forstfachkraft sit on this forester."
  },
  {
    "fromId": "appr.revierjaeger",
    "toId": "http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908",
    "strength": 1,
    "reason": "A broader option. Animal training, including hunting dogs, hires this hunting apprenticeship. Jagdhundetrainer*in sits on this trainer. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.revierjaeger",
    "toId": "de-ausbildung-fischwirt",
    "strength": 1,
    "reason": "A broader option. Fishery and aquaculture hire this hunting apprenticeship. Fischereifachkraft sits on this fisher."
  },
  {
    "fromId": "appr.revierjaeger",
    "toId": "de-ausbildung-landwirt",
    "strength": 1,
    "reason": "A broader option. Farming hires this hunting apprenticeship. Landwirtschaftliche Fachkraft sits on this farmer."
  },
  {
    "fromId": "appr.revierjaeger",
    "toId": "de-ausbildung-tierpfleger",
    "strength": 1,
    "reason": "A broader option. Caring for animals in enclosures hires this hunting apprenticeship. Zoo-Tierpfleger*in sits on this keeper. Excluded animal-keeper records are unused."
  },
  {
    "fromId": "appr.rollladen-und-sonnenschutzmechatroniker",
    "toId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "strength": 1,
    "reason": "A broader option. Building electrical systems hire this sun-protection apprenticeship. Gebäudetechniker*in Elektro sits on this electrician. No energy-and-building electrician is stored under that name."
  },
  {
    "fromId": "appr.rollladen-und-sonnenschutzmechatroniker",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade and building-envelope installation hire this sun-protection apprenticeship. Gebäudehüllenmonteur*in sits on this fitter. The window maker is a different record."
  },
  {
    "fromId": "appr.rollladen-und-sonnenschutzmechatroniker",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "strength": 1,
    "reason": "A broader option. Craft drive and motor work, including gates, hire this sun-protection apprenticeship. No gate-drive service technician is stored. The same occupation under the vocational training act is a different record and is not a second link."
  },
  {
    "fromId": "appr.rollladen-und-sonnenschutzmechatroniker",
    "toId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "strength": 1,
    "reason": "A broader option. Building automation hires this sun-protection apprenticeship. Gebäudeautomations-Techniker*in and Smart-Building-Techniker*in sit on this electrician. The smart-home engineer is excluded. The building-systems technician is a different record."
  },
  {
    "fromId": "appr.sattler",
    "toId": "de-ausbildung-fachkraft-lederverarbeitung",
    "strength": 1,
    "reason": "A broader option. Leather processing hires this saddlery apprenticeship. Lederverarbeiter*in sits on this occupation. Lederwarenmacher*in also sits on the stored saddler. No fine leatherworker or separate belt maker is stored."
  },
  {
    "fromId": "appr.sattler",
    "toId": "de-ausbildung-polsterer",
    "strength": 1,
    "reason": "A broader option. Furniture upholstery hires this saddlery apprenticeship. Möbelpolsterer*in sits on this upholsterer."
  },
  {
    "fromId": "appr.sattler",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration hires this saddlery apprenticeship. Innenausstatter*in sits on this decorator."
  },
  {
    "fromId": "appr.sattler",
    "toId": "de-ausbildung-segelfertiger",
    "strength": 1,
    "reason": "A broader option. Sailmaking hires this saddlery apprenticeship. Segeltuchmacher*in and Segeltechniker*in sit on this sailmaker."
  },
  {
    "fromId": "appr.schaedlingsbekaempfer",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "A broader option. Official food control hires this pest-control apprenticeship. Lebensmittelinspektor*in and Fachkraft für Lebensmittelüberwachung sit on this inspector. Pest monitoring in food businesses stays with the stored pest controller. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.schaedlingsbekaempfer",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. Wood and building protection hire this pest-control apprenticeship. Bautenschutztechniker*in and Holzschutzfachkraft sit on this protector. The two-year building-protection worker is a different record."
  },
  {
    "fromId": "appr.schaedlingsbekaempfer",
    "toId": "de-ausbildung-gebaeudereiniger",
    "strength": 1,
    "reason": "A broader option. Building cleaning hires this pest-control apprenticeship. The caretaker also carries this name and is a different record."
  },
  {
    "fromId": "appr.schaedlingsbekaempfer",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "strength": 1,
    "reason": "A broader option. Plant-protection advice hires this pest-control apprenticeship. Pflanzenschutzfachberater*in sits on this advisor. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-medientechnologe-siebdruck",
    "strength": 1,
    "reason": "A broader option. Screen printing hires this sign-making apprenticeship. Siebdrucker*in sits on this occupation. The textile screen printer is a different record."
  },
  {
    "fromId": "appr.schilder-und-lichtreklamehersteller",
    "toId": "http://data.europa.eu/esco/occupation/6175b828-026d-4fb4-8be7-418394e1add0",
    "strength": 1,
    "reason": "A broader option. Digital and large-format printing hire this sign-making apprenticeship. Digitaldruckmaschinenbediener*in and Digitaldrucker*in im Großformat sit on this printer. The offset printer is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-mediengestalter-digital-und-print",
    "strength": 1,
    "reason": "A broader option. Digital and print design hire this sign-making apprenticeship. Mediengestalter*in Grafik sits on this designer."
  },
  {
    "fromId": "appr.schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-metallbauer",
    "strength": 1,
    "reason": "A broader option. Metal construction, including sign frames, hires this sign-making apprenticeship. Stahlbauer*in sits on this builder."
  },
  {
    "fromId": "appr.schornsteinfeger",
    "toId": "de-ausbildung-feuerungs-schornsteinbauer",
    "strength": 1,
    "reason": "A broader option. Building furnaces and chimneys hires this chimney-sweep apprenticeship. Schornsteinbauer*in and Feuerungsbauer*in sit on this builder."
  },
  {
    "fromId": "appr.schornsteinfeger",
    "toId": "de-ausbildung-ofen-und-luftheizungsbauer",
    "strength": 1,
    "reason": "A broader option. Stoves and warm-air heating hire this chimney-sweep apprenticeship. Heizungsbauer*in (Ofen/Luft) sits on this builder. Sanitary and heating fitting is a different record."
  },
  {
    "fromId": "appr.schornsteinfeger",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "strength": 1,
    "reason": "A broader option. Sanitary, heating, and ventilation fitting hire this chimney-sweep apprenticeship. Installateur*in und Heizungsbauer*in sits on this mechanic. No separate heating fitter, heating service technician, or ventilation fitter is stored."
  },
  {
    "fromId": "appr.schuhfertiger",
    "toId": "de-ausbildung-massschuhmacher",
    "strength": 1,
    "reason": "A broader option. Bespoke shoes hire this industrial shoe-making apprenticeship. Schuhmacher*in (Maßarbeit) sits on this shoemaker."
  },
  {
    "fromId": "appr.schuhfertiger",
    "toId": "de-ausbildung-orthopaedieschuhmacher",
    "strength": 1,
    "reason": "A broader option. Orthopedic footwear hires this industrial shoe-making apprenticeship. Gesundheitsschuhmacher*in sits on this shoemaker."
  },
  {
    "fromId": "appr.schuhfertiger",
    "toId": "de-ausbildung-fachkraft-lederverarbeitung",
    "strength": 1,
    "reason": "A broader option. Leather processing hires this industrial shoe-making apprenticeship. Lederverarbeiter*in sits on this occupation. The saddler also carries Lederwarenmacher*in and is a separate link."
  },
  {
    "fromId": "appr.schuhfertiger",
    "toId": "de-ausbildung-sattler",
    "strength": 1,
    "reason": "A broader option. Saddlery hires this industrial shoe-making apprenticeship. Sattlerei-Fachkraft sits on this saddler. Leather-goods making is the separate leather-processing link."
  },
  {
    "fromId": "appr.segelfertiger",
    "toId": "de-ausbildung-bootsbauer",
    "strength": 1,
    "reason": "A broader option. Building boats hires this sailmaking apprenticeship. Yachtbauer*in and Schiffsbauer*in (kleinere Fahrzeuge) sit on this boat builder. The shipbuilder is a different record."
  },
  {
    "fromId": "appr.segelfertiger",
    "toId": "de-ausbildung-seiler",
    "strength": 1,
    "reason": "A broader option. Rope making hires this sailmaking apprenticeship. Seilhersteller*in and Seiltechniker*in sit on this rope maker."
  },
  {
    "fromId": "appr.segelfertiger",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior textiles hire this sailmaking apprenticeship. Innenausstatter*in sits on this decorator."
  },
  {
    "fromId": "appr.segelfertiger",
    "toId": "de-ausbildung-sattler",
    "strength": 1,
    "reason": "A broader option. Saddlery and canvas work hire this sailmaking apprenticeship. Sattlerei-Fachkraft sits on this saddler."
  },
  {
    "fromId": "appr.segelfertiger",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "strength": 1,
    "reason": "A broader option. Running textile machines, including sailcloth, hires this sailmaking apprenticeship. Textilmaschinenführer*in and Webereimechaniker*in sit on this mechanic."
  },
  {
    "fromId": "appr.seiler",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "strength": 1,
    "reason": "A broader option. Running textile machines hires this rope-making apprenticeship. Textilmaschinenführer*in sits on this mechanic."
  },
  {
    "fromId": "appr.seiler",
    "toId": "de-ausbildung-segelfertiger",
    "strength": 1,
    "reason": "A broader option. Sailmaking hires this rope-making apprenticeship. Segeltuchmacher*in sits on this sailmaker."
  },
  {
    "fromId": "appr.seiler",
    "toId": "de-ausbildung-fachkraft-veranstaltungstechnik",
    "strength": 1,
    "reason": "A broader option. Event technology, including stage rigging, hires this rope-making apprenticeship. Bühnentechniker*in sits on this technician. The boat rigger and the stage rigger are excluded."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "de-ausbildung-berufskraftfahrer",
    "strength": 1,
    "reason": "A broader option. Professional goods driving hires this delivery apprenticeship. LKW-Fahrer*in and Kraftfahrer*in sit on this driver. Passenger driving is a different record."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "de-ausbildung-fachkraft-kurier-express-post",
    "strength": 1,
    "reason": "A broader option. Courier, express, and postal delivery hire this delivery apprenticeship. The commercial courier clerk is a different record. Excluded courier-driver records are unused."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse logistics hire this delivery apprenticeship. Lagerfachkraft sits on this specialist. The forklift driver also carries Lagerlogistiker*in and is a separate link."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "de-ausbildung-fachlagerist",
    "strength": 1,
    "reason": "A broader option. The shorter warehouse occupation hires this delivery apprenticeship."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    "strength": 1,
    "reason": "A broader option. Bus driving hires this delivery apprenticeship. ÖPNV-Busfahrer*in and Reisebusfahrer*in sit on this driver. The taxi driver is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    "strength": 1,
    "reason": "A broader option. Taxi driving hires this delivery apprenticeship. Chauffeur*in sits on this driver. The bus driver is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "strength": 1,
    "reason": "A broader option. Waste and recycling work hire this delivery apprenticeship. Entsorgungsfachkraft sits on this technologist. No waste-truck driver is stored under that name. The duplicate waste-management record is unused."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    "strength": 1,
    "reason": "A broader option. Forklift driving hires this delivery apprenticeship. No separate pallet-truck driver is stored. Lagerlogistiker*in also sits on this driver and is the separate warehouse link. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.servicefahrer",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "strength": 1,
    "reason": "A broader option. Vehicle workshop service hires this delivery apprenticeship. Kfz-Mechatroniker*in and Automechaniker*in sit on this mechanic. No vehicle service mechanic is stored under that name."
  },
  {
    "fromId": "appr.servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-luftverkehrskaufmann",
    "strength": 1,
    "reason": "A broader option. Commercial air-transport work hires this airport-service apprenticeship. Luftverkehrsfachkraft sits on this clerk. The same Luftverkehrskaufmann/frau name also sits on the stored service clerk."
  },
  {
    "fromId": "appr.servicekaufmann-luftverkehr",
    "toId": "http://data.europa.eu/esco/occupation/f20d3ae6-baeb-482c-b68d-c2fb115e5dde",
    "strength": 1,
    "reason": "A broader option. Cabin crew hires this airport-service apprenticeship. Kabinenbesatzungsmitglied sits on this attendant. The duplicate steward record is excluded. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.servicekaufmann-luftverkehr",
    "toId": "de-cleanup2026-flugzeugabfertiger",
    "strength": 1,
    "reason": "A broader option. Aircraft ground handling hires this airport-service apprenticeship. Vorfeldmitarbeiter*in and Ramp Agent sit on this handler."
  },
  {
    "fromId": "appr.servicekaufmann-luftverkehr",
    "toId": "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    "strength": 1,
    "reason": "A broader option. Air-cargo handling hires this airport-service apprenticeship. Mitarbeiter*in für Luftfrachtoperationen sits on this coordinator. The transport dispatcher is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-tourismuskaufmann",
    "strength": 1,
    "reason": "A broader option. Tourism sales hire this airport-service apprenticeship. Reiseverkehrskaufmann/frau sits on this clerk. The travel advisor is a different record."
  },
  {
    "fromId": "appr.servicekaufmann-luftverkehr",
    "toId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "strength": 1,
    "reason": "A broader option. Hotel reception hires this airport-service apprenticeship. Hotelrezeptionist*in sits on this receptionist. The catalog role is seniority 1."
  },
  {
    "fromId": "appr.servicekaufmann-luftverkehr",
    "toId": "http://data.europa.eu/esco/occupation/933d02c0-3dfa-418f-9c2d-470b525cc42c",
    "strength": 1,
    "reason": "A broader option. Passenger and baggage screening hire this airport-service apprenticeship. Gepäckprüfer*in and Handgepäckkontrolleur*in sit on this officer. The airport security officer is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "de-ausbildung-brunnenbauer",
    "strength": 1,
    "reason": "A broader option. Well construction hires this special-foundations apprenticeship. Brunnenbohrer*in sits on this builder. The drilling-rig operator also carries this name and is a separate link."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "strength": 1,
    "reason": "A broader option. Drilling-rig operation hires this special-foundations apprenticeship. Bohrgerätebediener*in sits on this driller. Brunnenbauer*in also sits here, and the well builder is the separate link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "de-ausbildung-kanalbauer",
    "strength": 1,
    "reason": "A broader option. Sewer and underground pipe construction hire this special-foundations apprenticeship. Rohrleitungsbauer*in (Abwasser) sits on this builder. Plant pipefitting sits on the industrial mechanic, a different record."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "de-ausbildung-wasserbauer",
    "strength": 1,
    "reason": "A broader option. Hydraulic construction hires this special-foundations apprenticeship. Gewässerbauer*in sits on this builder."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "http://data.europa.eu/esco/occupation/5a596834-bc8f-4273-8d09-006957b60347",
    "strength": 1,
    "reason": "A broader option. Construction diving hires this special-foundations apprenticeship. Offshore-Taucher*in sits on this diver. The rescue diver is excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating construction plant hires this special-foundations apprenticeship. Baumaschinenführer*in sits on this operator. The construction-machine mechanic is a different record."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Road construction hires this special-foundations apprenticeship. Asphaltbauer*in sits on this builder."
  },
  {
    "fromId": "appr.spezialtiefbauer",
    "toId": "de-ausbildung-gleisbauer",
    "strength": 1,
    "reason": "A broader option. Track construction hires this special-foundations apprenticeship. Bahngleisbauer*in sits on this builder."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-holzspielzeugmacher",
    "strength": 1,
    "reason": "A broader option. Wooden toys hire this toy-making apprenticeship. Holzspielwarenmacher*in sits on this maker."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-technischer-modellbauer",
    "strength": 1,
    "reason": "A broader option. Technical model making hires this toy-making apprenticeship. Prototypenbauer*in sits on this maker. No separate pattern maker is stored."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing hires this toy-making apprenticeship. Kunststofftechniker*in sits on this technologist. The former process-mechanic title is not stored as a separate role."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-textil-und-modeschneider",
    "strength": 1,
    "reason": "A broader option. Textile cutting and sewing, including soft toys, hire this toy-making apprenticeship. Schneider*in sits on this cutter."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this toy-making apprenticeship. Schreiner*in sits on this joiner."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-packmitteltechnologe",
    "strength": 1,
    "reason": "A broader option. Packaging production hires this toy-making apprenticeship. Verpackungsmitteltechnolog*in sits on this technologist."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running production plant hires this toy-making apprenticeship. Anlagenführer*in sits on this operator."
  },
  {
    "fromId": "appr.spielzeughersteller",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. Retail sales hire this toy-making apprenticeship. Einzelhandelskaufmann/frau sits on this clerk. No toy-shop specialist is stored."
  },
  {
    "fromId": "appr.steinmetz-und-steinbildhauer",
    "toId": "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    "strength": 1,
    "reason": "A broader option. Freelance sculpture hires this stonemasonry apprenticeship. Tonbildhauer*in sits on this sculptor. Steinbildhauer*in already sits on the stored stonemason. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.steinmetz-und-steinbildhauer",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "strength": 1,
    "reason": "A broader option. Tiling hires this stonemasonry apprenticeship. Fliesenleger*in sits on this tiler."
  },
  {
    "fromId": "appr.steinmetz-und-steinbildhauer",
    "toId": "de-ausbildung-maurer",
    "strength": 1,
    "reason": "A broader option. Bricklaying hires this stonemasonry apprenticeship."
  },
  {
    "fromId": "appr.steinmetz-und-steinbildhauer",
    "toId": "de-ausbildung-werksteinhersteller",
    "strength": 1,
    "reason": "A broader option. Cast stone hires this stonemasonry apprenticeship. Betonfertigteilhersteller*in and Kunststeinfertiger*in sit on this maker. The terrazzo setter is excluded."
  },
  {
    "fromId": "appr.steinmetz-und-steinbildhauer",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plaster and stucco hire this stonemasonry apprenticeship. Verputzer*in sits on this plasterer."
  },
  {
    "fromId": "appr.steinmetz-und-steinbildhauer",
    "toId": "de-ausbildung-gaertner",
    "strength": 1,
    "reason": "A broader option. Landscape construction, including natural-stone garden work, hires this stonemasonry apprenticeship. Landschaftsgärtner*in sits on this gardener."
  },
  {
    "fromId": "appr.strassenbauer",
    "toId": "de-ausbildung-strassenwaerter",
    "strength": 1,
    "reason": "A broader option. Road maintenance hires this road-building apprenticeship. Straßeninstandhalter*in sits on this warden."
  },
  {
    "fromId": "appr.strassenbauer",
    "toId": "de-ausbildung-kanalbauer",
    "strength": 1,
    "reason": "A broader option. Sewer construction on the same sites hires this road-building apprenticeship. Kanalbauarbeiter*in sits on this builder."
  },
  {
    "fromId": "appr.strassenbauer",
    "toId": "de-ausbildung-gleisbauer",
    "strength": 1,
    "reason": "A broader option. Track construction hires this road-building apprenticeship. Bahngleisbauer*in sits on this builder."
  },
  {
    "fromId": "appr.strassenbauer",
    "toId": "de-ausbildung-gaertner",
    "strength": 1,
    "reason": "A broader option. Roadside landscape work hires this road-building apprenticeship. Landschaftsgärtner*in sits on this gardener."
  },
  {
    "fromId": "appr.strassenbauer",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating pavers and rollers hires this road-building apprenticeship. Baumaschinenführer*in sits on this operator."
  },
  {
    "fromId": "appr.strassenbauer",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "strength": 1,
    "reason": "A broader option. Concrete construction hires this road-building apprenticeship. Betonbauer*in and Stahlbetonbauer*in sit on this builder."
  },
  {
    "fromId": "appr.strassenbauer",
    "toId": "de-ausbildung-vermessungstechniker",
    "strength": 1,
    "reason": "A broader option. Site surveying hires this road-building apprenticeship. Geomatiker*in (technisch) sits on this surveyor. The excluded surveyor record is unused."
  },
  {
    "fromId": "appr.strassenwaerter",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Building roads hires this road-maintenance apprenticeship. Asphaltbauer*in sits on this builder."
  },
  {
    "fromId": "appr.strassenwaerter",
    "toId": "de-ausbildung-gaertner",
    "strength": 1,
    "reason": "A broader option. Roadside planting hires this road-maintenance apprenticeship. Landschaftsgärtner*in sits on this gardener."
  },
  {
    "fromId": "appr.strassenwaerter",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating maintenance plant hires this road-maintenance apprenticeship. Baumaschinenführer*in sits on this operator."
  },
  {
    "fromId": "appr.strassenwaerter",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "strength": 1,
    "reason": "A broader option. Wastewater work, including drainage, hires this road-maintenance apprenticeship. Abwassertechniker*in sits on this technologist."
  },
  {
    "fromId": "appr.strassenwaerter",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "strength": 1,
    "reason": "A broader option. Water supply hires this road-maintenance apprenticeship. Trinkwassertechniker*in sits on this technologist."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Drywall and interior fitting hire this plaster apprenticeship. Innenausbauer*in sits on this fitter. The interior-fitter record at seniority 3 is a different record."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Painting and coating hire this plaster apprenticeship. Anstreicher*in and Beschichter*in sit on this painter."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this plaster apprenticeship. WDVS-Monteur*in sits on this specialist. Metal facade installation is a separate link. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade installation hires this plaster apprenticeship. Gebäudehüllenmonteur*in sits on this fitter. External wall insulation is the separate insulation link."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-ausbildung-estrichleger",
    "strength": 1,
    "reason": "A broader option. Screed laying hires this plaster apprenticeship. Estrichfachkraft sits on this layer."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "strength": 1,
    "reason": "A broader option. Tiling hires this plaster apprenticeship. Fliesenleger*in sits on this tiler."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-ausbildung-maurer",
    "strength": 1,
    "reason": "A broader option. Bricklaying on the same sites hires this plaster apprenticeship."
  },
  {
    "fromId": "appr.stuckateur",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "strength": 1,
    "reason": "A broader option. Building insulation hires this plaster apprenticeship. Dämmtechniker*in sits on this insulator. The industrial insulator is a different record."
  },
  {
    "fromId": "appr.suesswarentechnologe",
    "toId": "de-ausbildung-konditor",
    "strength": 1,
    "reason": "A broader option. Pastry and confectionery hire this sweets apprenticeship. Süßwarenbäcker*in sits on this pastry chef. The excluded pastry record is unused."
  },
  {
    "fromId": "appr.suesswarentechnologe",
    "toId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "strength": 1,
    "reason": "A broader option. Chocolate making hires this sweets apprenticeship. Schokoladenmacher*in sits on this chocolatier. Confiseur*in sits on the excluded pastry supervisor. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.suesswarentechnologe",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Food production hires this sweets apprenticeship. Lebensmitteltechniker*in sits on this specialist. Food packaging is a separate link."
  },
  {
    "fromId": "appr.suesswarentechnologe",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running food-production plant hires this sweets apprenticeship. Anlagenführer*in sits on this operator. No separate food-machine operator is stored."
  },
  {
    "fromId": "appr.suesswarentechnologe",
    "toId": "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    "strength": 1,
    "reason": "A broader option. Food and drink packaging hire this sweets apprenticeship. Lebensmitteltechnologe*in also sits on this technologist and is the separate food-production link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.suesswarentechnologe",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "strength": 1,
    "reason": "A broader option. Food inspection hires this sweets apprenticeship. Qualitätsprüfer*in sits on this inspector. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.suesswarentechnologe",
    "toId": "de-ausbildung-baecker",
    "strength": 1,
    "reason": "A broader option. Bakery production hires this sweets apprenticeship. Brotbäcker*in sits on this baker. The excluded baker record is unused."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "de-ausbildung-textil-und-modeschneider",
    "strength": 1,
    "reason": "A broader option. Cutting and sewing garments hire this textile-craft apprenticeship. Schneider*in and Modeschneider*in sit on this cutter."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior textiles hire this textile-craft apprenticeship. Innenausstatter*in sits on this decorator."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "de-ausbildung-produktveredler-textil",
    "strength": 1,
    "reason": "A broader option. Textile finishing hires this textile-craft apprenticeship. Textilveredler*in and Appreturtechniker*in sit on this finisher."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "strength": 1,
    "reason": "A broader option. Running textile machines hires this textile-craft apprenticeship. Textilmaschinenführer*in and Webereimechaniker*in sit on this mechanic."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "de-ausbildung-modist",
    "strength": 1,
    "reason": "A broader option. Millinery hires this textile-craft apprenticeship. Hutmacher*in sits on this milliner. The excluded hat-maker record is unused."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98",
    "strength": 1,
    "reason": "A broader option. Costume making hires this textile-craft apprenticeship. No theatre tailor is stored. The costume designer also carries Kostümmacher*in and is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "de-ausbildung-gestalter-visuelles-marketing",
    "strength": 1,
    "reason": "A broader option. Visual merchandising hires this textile-craft apprenticeship. Schauwerbegestalter*in sits on this designer."
  },
  {
    "fromId": "appr.textilgestalter-handwerk",
    "toId": "de-ausbildung-verkaeufer",
    "strength": 1,
    "reason": "A broader option. Shop sales hire this textile-craft apprenticeship. No textile or fabric shop specialist is stored. The retail clerk is a different record."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-produktpruefer-textil",
    "strength": 1,
    "reason": "A broader option. Inspecting textile goods hires this textile-laboratory apprenticeship. Stoffkontrolleur*in sits on this inspector. Laboratory textile testing stays with the stored laboratory occupation."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. A chemical laboratory hires this textile-laboratory apprenticeship."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-lacklaborant",
    "strength": 1,
    "reason": "A broader option. A coatings laboratory hires this textile-laboratory apprenticeship."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this textile-laboratory apprenticeship. The excluded materials-tester record is unused."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-physiklaborant",
    "strength": 1,
    "reason": "A broader option. A physics laboratory hires this textile-laboratory apprenticeship."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-produktveredler-textil",
    "strength": 1,
    "reason": "A broader option. Textile finishing hires this textile-laboratory apprenticeship. Textilveredler*in sits on this finisher."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "strength": 1,
    "reason": "A broader option. Running textile machines hires this textile-laboratory apprenticeship. Textilmaschinenführer*in sits on this mechanic."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Running chemical plant hires this textile-laboratory apprenticeship. Anlagenfahrer*in Chemie sits on this operator."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "strength": 1,
    "reason": "A broader option. Textile quality assurance hires this textile-laboratory apprenticeship. Textil- und Bekleidungsqualitätscontroller*in sits on this inspector. Production inspection is the separate textile product inspector. The catalog role is seniority 5."
  },
  {
    "fromId": "appr.textillaborant",
    "toId": "de-cleanup2026-textiltechniker",
    "strength": 1,
    "reason": "A broader option. The textile technician qualification hires this textile-laboratory apprenticeship. Textiltechnologe*in and Textilproduktionstechniker*in sit on this technician. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "de-ausbildung-gebaeudereiniger",
    "strength": 1,
    "reason": "A broader option. Building cleaning hires this textile-cleaning apprenticeship. The caretaker also carries this name and is a different record."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "de-ausbildung-hauswirtschafter",
    "strength": 1,
    "reason": "A broader option. Household management, including laundry, hires this textile-cleaning apprenticeship. Hauswirtschaftsfachkraft sits on this housekeeper."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    "strength": 1,
    "reason": "A broader option. Reprocessing medical devices hires this textile-cleaning apprenticeship. Desinfektionsassistent*in sits on this specialist. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "de-ausbildung-aenderungsschneider",
    "strength": 1,
    "reason": "A broader option. Clothing alterations hire this textile-cleaning apprenticeship. Änderungsnäher*in sits on this tailor. The fashion cutter is a different record."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "de-ausbildung-produktveredler-textil",
    "strength": 1,
    "reason": "A broader option. Textile finishing hires this textile-cleaning apprenticeship. Textilveredler*in sits on this finisher."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "strength": 1,
    "reason": "A broader option. Running textile machines hires this textile-cleaning apprenticeship. Textilmaschinenführer*in sits on this mechanic. The general plant operator is a different record."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "de-cleanup2026-housekeeping-mitarbeiter",
    "strength": 1,
    "reason": "A broader option. Hotel housekeeping hires this textile-cleaning apprenticeship. Hotelfachkraft Housekeeping sits on this employee. No hospitality apprenticeship is stored under the Fachkraft im Gastgewerbe title. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.textilreiniger",
    "toId": "de-ausbildung-verkaeufer",
    "strength": 1,
    "reason": "A broader option. Shop sales hire this textile-cleaning apprenticeship. No textile shop specialist is stored. The retail clerk is a different record."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-glasapparatebauer",
    "strength": 1,
    "reason": "A broader option. Laboratory glass apparatus hire this thermometer apprenticeship. Laborglasbläser*in sits on this builder. The craft glassblower is a separate link."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-glasblaeser",
    "strength": 1,
    "reason": "A broader option. Craft glassblowing hires this thermometer apprenticeship. Laboratory glassblowing sits on the apparatus builder, which is a separate link."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this thermometer apprenticeship. Feinmechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hire this thermometer apprenticeship. Elektromechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial mechanics hire this thermometer apprenticeship. Betriebsmechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-physiklaborant",
    "strength": 1,
    "reason": "A broader option. A physics laboratory, including measurement, hires this thermometer apprenticeship."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this thermometer apprenticeship. The excluded materials-tester record is unused."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "strength": 1,
    "reason": "A broader option. Electronic instruments hire this thermometer apprenticeship. Geräteelektroniker*in sits on this electrician."
  },
  {
    "fromId": "appr.thermometermacher",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Precision optics hire this thermometer apprenticeship. Optiktechniker*in and Glasoptiker*in sit on this optician."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Road construction hires this civil-engineering apprenticeship. Asphaltbauer*in sits on this builder."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-kanalbauer",
    "strength": 1,
    "reason": "A broader option. Sewer and underground pipe construction hire this civil-engineering apprenticeship. Rohrleitungsbauer*in (Abwasser) sits on this builder. Utility-line building is a separate link."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-gleisbauer",
    "strength": 1,
    "reason": "A broader option. Track construction hires this civil-engineering apprenticeship. Bahngleisbauer*in sits on this builder."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-spezialtiefbauer",
    "strength": 1,
    "reason": "A broader option. Special foundations hire this civil-engineering apprenticeship. Gründungstechniker*in sits on this builder."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-brunnenbauer",
    "strength": 1,
    "reason": "A broader option. Well construction hires this civil-engineering apprenticeship. Brunnenbohrer*in sits on this builder."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Operating construction plant hires this civil-engineering apprenticeship. Baumaschinenführer*in sits on this operator."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-rohrleitungsbauer",
    "strength": 1,
    "reason": "A broader option. Laying utility lines hires this civil-engineering apprenticeship. Rohrverleger*in sits on this builder. Sewer pipes are the separate canal-builder link."
  },
  {
    "fromId": "appr.tiefbaufacharbeiter",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "strength": 1,
    "reason": "A broader option. Concrete construction hires this civil-engineering apprenticeship. Betonbauer*in and Stahlbetonbauer*in sit on this builder."
  },
  {
    "fromId": "appr.tiermedizinische-fachangestellte",
    "toId": "de-cleanup2026-medizinischer-technologe-veterinaermedizin",
    "strength": 1,
    "reason": "A broader option. Veterinary laboratory technology hires this veterinary-assistant apprenticeship. Veterinärmedizinische*r Labortechnolog*in sits on this technologist. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.tiermedizinische-fachangestellte",
    "toId": "de-ausbildung-tierpfleger",
    "strength": 1,
    "reason": "A broader option. Caring for animals hires this veterinary-assistant apprenticeship. Zoo-Tierpfleger*in sits on this keeper. Excluded animal-keeper records are unused."
  },
  {
    "fromId": "appr.tiermedizinische-fachangestellte",
    "toId": "http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908",
    "strength": 1,
    "reason": "A broader option. Animal training hires this veterinary-assistant apprenticeship. Hundeverhaltenstrainer*in sits on this trainer. The guide-dog trainer is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plaster and stucco hire this drywall apprenticeship. Verputzer*in sits on this plasterer."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Painting hires this drywall apprenticeship. Anstreicher*in sits on this painter."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-zimmerer",
    "strength": 1,
    "reason": "A broader option. Carpentry hires this drywall apprenticeship. The excluded carpenter record is unused."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this drywall apprenticeship. Schreiner*in sits on this joiner."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-estrichleger",
    "strength": 1,
    "reason": "A broader option. Screed laying hires this drywall apprenticeship. Estrichfachkraft sits on this layer."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration hires this drywall apprenticeship. Innenausstatter*in sits on this decorator."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "strength": 1,
    "reason": "A broader option. Tiling hires this drywall apprenticeship. Fliesenleger*in sits on this tiler."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this drywall apprenticeship. WDVS-Monteur*in sits on this specialist. Metal facade installation is a separate link. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade installation hires this drywall apprenticeship. Gebäudehüllenmonteur*in sits on this fitter. External wall insulation is the separate insulation link."
  },
  {
    "fromId": "appr.trockenbaumonteur",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "strength": 1,
    "reason": "A broader option. Building insulation hires this drywall apprenticeship. Isolierer*in and Dämmtechniker*in sit on this insulator."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this watchmaking apprenticeship. Feinmechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Goldsmithing hires this watchmaking apprenticeship. Goldschmied*in and Silberschmied*in sit on this smith."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "strength": 1,
    "reason": "A broader option. Bench jewelry hires this watchmaking apprenticeship. Juwelenmontage*in sits on this jeweler. Watch and jewelry retail is the separate shop link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Metal engraving hires this watchmaking apprenticeship. Metallgraveur*in sits on this engraver. The jewelry engraving-machine operator is excluded."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hire this watchmaking apprenticeship. Elektromechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "strength": 1,
    "reason": "A broader option. Electronic devices, including quartz watches, hire this watchmaking apprenticeship. Geräteelektroniker*in sits on this electrician."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining small parts hires this watchmaking apprenticeship. The excluded machining record is unused."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-hoerakustiker",
    "strength": 1,
    "reason": "A broader option. Hearing-aid fitting, a neighboring precision craft, hires this watchmaking apprenticeship."
  },
  {
    "fromId": "appr.uhrmacher",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "strength": 1,
    "reason": "A broader option. Retail sales hire this watchmaking apprenticeship. Einzelhandelskaufmann/frau sits on this clerk. No watch and jewelry shop specialist is stored. The watch production helper is a different record."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-ausbildung-fachkraft-veranstaltungstechnik",
    "strength": 1,
    "reason": "A broader option. Event technology hires this event-commerce apprenticeship. Veranstaltungstechniker*in and Bühnentechniker*in sit on this technician."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-marketingkommunikation",
    "strength": 1,
    "reason": "A broader option. Marketing communication hires this event-commerce apprenticeship."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-ausbildung-tourismuskaufmann",
    "strength": 1,
    "reason": "A broader option. Tourism sales hire this event-commerce apprenticeship. Reiseverkehrskaufmann/frau sits on this clerk."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff",
    "strength": 1,
    "reason": "A broader option. Wedding planning hires this event-commerce apprenticeship. Hochzeitsorganisator*in and Veranstaltungsplaner*in sit on this planner. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "strength": 1,
    "reason": "A broader option. Hotel operations, including banquets, hire this event-commerce apprenticeship. Hotelfachkraft sits on this professional. The banquet manager sits on the excluded venue lead."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-cleanup2026-cateringmanager",
    "strength": 1,
    "reason": "A broader option. Running catering hires this event-commerce apprenticeship. Leiter*in Catering and Verpflegungsmanager*in sit on this manager. The catalog role is seniority 5."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-cleanup2026-kuenstleragent",
    "strength": 1,
    "reason": "A broader option. Artist representation hires this event-commerce apprenticeship. No booking agent is stored under that name. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-ausbildung-sport-und-fitnesskaufmann",
    "strength": 1,
    "reason": "A broader option. Sports and fitness commerce hire this event-commerce apprenticeship."
  },
  {
    "fromId": "appr.veranstaltungskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "strength": 1,
    "reason": "A broader option. Office administration hires this event-commerce apprenticeship. Bürokaufmann/frau sits on this clerk."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-oberflaechenbeschichter",
    "strength": 1,
    "reason": "A broader option. Galvanizing hires this coating apprenticeship. Galvaniseur*in sits on this coater. Oberflächenbeschichter*in (Technik) already sits on the stored coating mechanic. No hot-dip galvanizer is stored."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-fahrzeuglackierer",
    "strength": 1,
    "reason": "A broader option. Vehicle painting hires this coating apprenticeship. The excluded vehicle painter is unused."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Painting and coating hire this coating apprenticeship. Anstreicher*in and Beschichter*in sit on this painter."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-lacklaborant",
    "strength": 1,
    "reason": "A broader option. A coatings laboratory hires this coating apprenticeship."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Running chemical plant hires this coating apprenticeship. Anlagenfahrer*in Chemie sits on this operator."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing hires this coating apprenticeship. Kunststofftechniker*in sits on this technologist. The former process-mechanic title is not stored as a separate role."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial mechanics hire this coating apprenticeship. Betriebsmechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running production plant hires this coating apprenticeship. Anlagenführer*in sits on this operator."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this coating apprenticeship. The excluded materials-tester record is unused."
  },
  {
    "fromId": "appr.verfahrensmechaniker-beschichtungstechnik",
    "toId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "strength": 1,
    "reason": "A broader option. Rust protection hires this coating apprenticeship. Rostschutzmaschinenbediener*in sits on this worker. Corrosion protection sits on an excluded surface-treatment worker. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-augenoptiker",
    "strength": 1,
    "reason": "A broader option. Dispensing optics hire this spectacle-making apprenticeship. Brillenoptiker*in sits on this optician. Augenoptiker*in as a bare title sits on the optometrist, a different record."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Precision optics hire this spectacle-making apprenticeship. Optiktechniker*in and Glasoptiker*in sit on this optician."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-hoerakustiker",
    "strength": 1,
    "reason": "A broader option. Hearing-aid fitting, a neighboring precision craft, hires this spectacle-making apprenticeship."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this spectacle-making apprenticeship. Feinmechaniker*in sits on this mechanic. The tool mechanic also carries a related title and is a different record."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hire this spectacle-making apprenticeship. Elektromechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing, including spectacle frames, hires this spectacle-making apprenticeship. Kunststofftechniker*in sits on this technologist."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. Industrial glass processing hires this spectacle-making apprenticeship. Glasverarbeitungstechniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-zahntechniker",
    "strength": 1,
    "reason": "A broader option. Dental technology, a neighboring precision craft, hires this spectacle-making apprenticeship. Zahnprothetiktechniker*in sits on this technician."
  },
  {
    "fromId": "appr.verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-orthopaedietechnik-mechaniker",
    "strength": 1,
    "reason": "A broader option. Orthopedic technology, a neighboring precision craft, hires this spectacle-making apprenticeship. Prothesenbauer*in sits on this mechanic."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-flachglastechnologe",
    "strength": 1,
    "reason": "A broader option. Flat glass hires this glass-processing apprenticeship. Flachglasbearbeiter*in sits on this technologist."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glasmacher",
    "strength": 1,
    "reason": "A broader option. Industrial glassmaking hires this glass-processing apprenticeship. Industrieglasmacher*in sits on this maker. Blown-glass making sits on the glassblower, which is a separate link."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glasveredler",
    "strength": 1,
    "reason": "A broader option. Finishing glass surfaces hires this glass-processing apprenticeship. Glasoberflächenveredler*in sits on this finisher. Excluded glass polishers are unused."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glasapparatebauer",
    "strength": 1,
    "reason": "A broader option. Laboratory glass apparatus hire this glass-processing apprenticeship. Laborglasbläser*in sits on this builder."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glasblaeser",
    "strength": 1,
    "reason": "A broader option. Craft glassblowing hires this glass-processing apprenticeship. Glasmacher*in (Blastechnik) sits on this blower. Industrial glassmaking is a separate link."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glaser",
    "strength": 1,
    "reason": "A broader option. Glazing hires this glass-processing apprenticeship. Verglasungstechniker*in sits on this glazier."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Precision optics hire this glass-processing apprenticeship. Glasoptiker*in sits on this optician."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-industriekeramiker-anlagentechnik",
    "strength": 1,
    "reason": "A broader option. Running ceramic plant hires this glass-processing apprenticeship. Keramikanlagenführer*in sits on this ceramicist. This is the plant-technology occupation."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this glass-processing apprenticeship. The excluded materials-tester record is unused."
  },
  {
    "fromId": "appr.verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running production plant hires this glass-processing apprenticeship. Anlagenführer*in sits on this operator. Ceramic plant operation is the separate industrial-ceramicist link."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-giessereimechaniker",
    "strength": 1,
    "reason": "A broader option. Foundry work hires this metal-processing apprenticeship. Metallgießer*in and Gießer*in sit on this mechanic."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining hires this metal-processing apprenticeship. The excluded machining record is unused."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial mechanics hire this metal-processing apprenticeship. Betriebsmechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Toolmaking hires this metal-processing apprenticeship. Werkzeugbauer*in sits on this mechanic."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-konstruktionsmechaniker",
    "strength": 1,
    "reason": "A broader option. Metal construction hires this metal-processing apprenticeship. Metallkonstrukteur*in and Stahlbauer*in sit on this mechanic. The craft metal builder also carries these names and is a different record."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-stanz-und-umformmechaniker",
    "strength": 1,
    "reason": "A broader option. Stamping and forming hire this metal-processing apprenticeship. Stanztechniker*in and Umformtechniker*in sit on this mechanic."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-oberflaechenbeschichter",
    "strength": 1,
    "reason": "A broader option. Surface coating and galvanizing hire this metal-processing apprenticeship. Galvaniseur*in sits on this coater."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. Materials testing hires this metal-processing apprenticeship. The excluded materials-tester record is unused."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hire this metal-processing apprenticeship. Elektromechaniker*in sits on this mechanic."
  },
  {
    "fromId": "appr.verfahrenstechnologe-metall",
    "toId": "http://data.europa.eu/esco/occupation/cb3432f8-bad7-4703-ba66-dc980a4ce4f7",
    "strength": 1,
    "reason": "A broader option. Metal recycling hires this metal-processing apprenticeship. The waste-management apprenticeship and the excluded waste collector are different records. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-brauer-maelzer",
    "strength": 1,
    "reason": "A broader option. Brewing and malting hire this milling apprenticeship. Bierbrauer*in and Mälzer*in sit on this brewer. Excluded brewery and malt-house records are unused."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-baecker",
    "strength": 1,
    "reason": "A broader option. Bakery production hires this milling apprenticeship. Brotbäcker*in sits on this baker. The excluded baker record is unused."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Food production hires this milling apprenticeship. Lebensmitteltechniker*in sits on this specialist. The further-training title is this occupation."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running food-production plant hires this milling apprenticeship. Anlagenführer*in sits on this operator. No separate food-machine operator is stored."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-fachkraft-agrarservice",
    "strength": 1,
    "reason": "A broader option. Agricultural services, including grain handling, hire this milling apprenticeship."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-landwirt",
    "strength": 1,
    "reason": "A broader option. Farming hires this milling apprenticeship. Landwirtschaftliche Fachkraft sits on this farmer."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "strength": 1,
    "reason": "A broader option. Warehouse logistics, including grain stores, hire this milling apprenticeship. Lagerfachkraft sits on this specialist. The forklift driver also carries Lagerlogistiker*in and is a different record."
  },
  {
    "fromId": "appr.verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "strength": 1,
    "reason": "A broader option. Food inspection hires this milling apprenticeship. Lebensmittelproduktprüfer*in and Qualitätsprüfer*in sit on this inspector. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-maler-und-lackierer",
    "strength": 1,
    "reason": "A broader option. Painting and finishing hire this gilding apprenticeship. Anstreicher*in sits on this painter."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-holzbildhauer",
    "strength": 1,
    "reason": "A broader option. Wood carving hires this gilding apprenticeship. Holzschnitzer*in sits on this carver. The freelance sculptor also carries this name and is a different record. The excluded wood-carver record is unused."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Goldsmithing hires this gilding apprenticeship. Goldschmied*in sits on this smith."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Metal engraving hires this gilding apprenticeship. Metallgraveur*in sits on this engraver."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plaster and stucco, including gilded ornament, hire this gilding apprenticeship. Verputzer*in sits on this plasterer."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-glas-porzellanmaler",
    "strength": 1,
    "reason": "A broader option. Painting glass and porcelain hires this gilding apprenticeship. Porzellanmaler*in and Glasgestalter*in sit on this painter. The factory porcelain painter is a different record."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Sign making, including gilded lettering, hires this gilding apprenticeship. Schildermacher*in sits on this maker."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery, including frames that are gilded, hires this gilding apprenticeship. Schreiner*in sits on this joiner."
  },
  {
    "fromId": "appr.vergolder",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration hires this gilding apprenticeship. Innenausstatter*in sits on this decorator."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Drywall and interior fitting hire this insulation apprenticeship. Innenausbauer*in sits on this fitter. The interior fitter at seniority 3 is a different record."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "strength": 1,
    "reason": "A broader option. External wall insulation hires this insulation apprenticeship. WDVS-Monteur*in sits on this specialist. Metal facade installation is a separate link. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade installation hires this insulation apprenticeship. Gebäudehüllenmonteur*in sits on this fitter. External wall insulation is the separate insulation link."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-stuckateur",
    "strength": 1,
    "reason": "A broader option. Plaster hires this insulation apprenticeship. Verputzer*in sits on this plasterer."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-zimmerer",
    "strength": 1,
    "reason": "A broader option. Carpentry hires this insulation apprenticeship. The excluded carpenter record is unused."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-dachdecker",
    "strength": 1,
    "reason": "A broader option. Roofing hires this insulation apprenticeship. Dachdeckerfachkraft sits on this roofer. The excluded roofer record is unused."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-klempner",
    "strength": 1,
    "reason": "A broader option. Plumbing sheet metal, including roof and facade cladding, hires this insulation apprenticeship."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "strength": 1,
    "reason": "A broader option. Sanitary, heating, and ventilation fitting hire this insulation apprenticeship. SHK-Anlagenmechaniker*in sits on this mechanic. Refrigeration plant is a separate link."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-ausbildung-mechatroniker-kaeltetechnik",
    "strength": 1,
    "reason": "A broader option. Refrigeration plant hires this insulation apprenticeship. Kälteanlagenbauer*in and Klimaanlagenmechaniker*in sit on this mechanic."
  },
  {
    "fromId": "appr.waerme-kaelte-schallschutzisolierer",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader option. Building-energy advice hires this insulation apprenticeship. Energieberater*in für Gebäude sits on this advisor. The residential energy advisor is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-rohrleitungsbauer",
    "strength": 1,
    "reason": "A broader option. Pipeline construction hires this water-construction apprenticeship. This occupation was renamed from Rohrleitungsbauer*in. Rohrleitungsbauer*in (Abwasser) sits on the canal builder, which is a separate link."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-kanalbauer",
    "strength": 1,
    "reason": "A broader option. Sewer construction hires this water-construction apprenticeship. Kanalbauarbeiter*in sits on this builder."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-brunnenbauer",
    "strength": 1,
    "reason": "A broader option. Well building hires this water-construction apprenticeship. Brunnenbohrer*in sits on this driller."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "strength": 1,
    "reason": "A broader option. Earthworks and civil engineering hire this water-construction apprenticeship."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-strassenbauer",
    "strength": 1,
    "reason": "A broader option. Road construction hires this water-construction apprenticeship."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "strength": 1,
    "reason": "A broader option. Drinking-water treatment and distribution hire this water-construction apprenticeship. The former Fachkraft für Wasserversorgungstechnik is this technologist. Trinkwassertechniker*in sits on this occupation."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "strength": 1,
    "reason": "A broader option. Wastewater treatment hires this water-construction apprenticeship. The former Fachkraft für Abwassertechnik is this technologist. Abwassertechniker*in and Kläranlagenfachkraft sit on this occupation."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Construction plant hires this water-construction apprenticeship. Baumaschinenführer*in sits on this operator. The bulldozer operator also carries that name and is excluded."
  },
  {
    "fromId": "appr.wasserbauer",
    "toId": "http://data.europa.eu/esco/occupation/5a596834-bc8f-4273-8d09-006957b60347",
    "strength": 1,
    "reason": "A broader option. Commercial diving on construction sites hires this water-construction apprenticeship. Bautaucher*in sits on this diver. No separate Berufstaucher title is stored. The harvest diver and the rescue diver are excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.weintechnologe",
    "toId": "de-ausbildung-fachkraft-fruchtsafttechnik",
    "strength": 1,
    "reason": "A broader option. Juice production hires this wine-technology apprenticeship. Fruchtsaftproduktionsfachkraft sits on this specialist."
  },
  {
    "fromId": "appr.weintechnologe",
    "toId": "de-ausbildung-brenner",
    "strength": 1,
    "reason": "A broader option. Distilling fruit and wine hires this wine-technology apprenticeship. Destillateur*in sits on this distiller. Blending and finishing spirits stays on Destillateur*in, a separate link."
  },
  {
    "fromId": "appr.weintechnologe",
    "toId": "de-ausbildung-destillateur",
    "strength": 1,
    "reason": "A broader option. Blending and finishing spirits hires this wine-technology apprenticeship. Brennmeister*in (fachlich) sits on this specialist. Distilling farm raw materials stays on Brenner*in."
  },
  {
    "fromId": "appr.weintechnologe",
    "toId": "de-ausbildung-brauer-maelzer",
    "strength": 1,
    "reason": "A broader option. Brewing and malting hire this wine-technology apprenticeship. Bierbrauer*in and Mälzer*in sit on this brewer."
  },
  {
    "fromId": "appr.weintechnologe",
    "toId": "de-ausbildung-chemielaborant",
    "strength": 1,
    "reason": "A broader option. Beverage analysis hires this wine-technology apprenticeship. No wine laboratory assistant is stored. Laborant*in Chemie sits on this assistant."
  },
  {
    "fromId": "appr.weintechnologe",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running production plant, including drink production, hires this wine-technology apprenticeship. Anlagenführer*in sits on this operator. No beverage-plant operator is stored."
  },
  {
    "fromId": "appr.weintechnologe",
    "toId": "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    "strength": 1,
    "reason": "A broader option. Wine service and advice hire this wine-technology apprenticeship. Weinberater*in and Weinkellner*in sit on this sommelier. The beer sommelier is excluded. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Goldsmithing hires this jewelry and watch production apprenticeship. Goldschmied*in and Silberschmied*in sit on this smith. No industrial jewelry finisher is stored. Bench mounting is Juwelier*in, a separate link."
  },
  {
    "fromId": "appr.werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "strength": 1,
    "reason": "A broader option. Bench jewelry hires this jewelry and watch production apprenticeship. Juwelenmontage*in sits on this jeweler. The goldsmith apprenticeship is a separate link. Watch and jewelry retail is the shop link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-feinpolierer",
    "strength": 1,
    "reason": "A broader option. Polishing metal surfaces hires this jewelry and watch production apprenticeship. The jewelry polisher is excluded. No precious-metal polisher is stored separately."
  },
  {
    "fromId": "appr.werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-verkaeufer",
    "strength": 1,
    "reason": "A broader option. Shop sales hire this jewelry and watch production apprenticeship. Verkaufsmitarbeiter*in sits on this salesperson. No jewelry and watch shop specialist is stored. Kaufmann/frau im Einzelhandel is the fuller retail apprenticeship and is a different record."
  },
  {
    "fromId": "appr.werksteinhersteller",
    "toId": "de-ausbildung-steinmetz-und-steinbildhauer",
    "strength": 1,
    "reason": "A broader option. Stonemasonry and stone sculpture hire this cast-stone apprenticeship. Steinmetz*in (Handwerk) sits on this mason. Industrial stone machining is Naturwerksteinmechaniker*in, a separate link."
  },
  {
    "fromId": "appr.werksteinhersteller",
    "toId": "de-ausbildung-naturwerksteinmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial stone machining hires this cast-stone apprenticeship. Natursteinbearbeiter*in and Steinmetz*in (industriell) sit on this mechanic. The stone polisher is excluded."
  },
  {
    "fromId": "appr.werksteinhersteller",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade installation hires this cast-stone apprenticeship. Fassadenbauer*in sits on this fitter. No natural-stone facade specialist is stored. Setting stone stays with the stonemason, a separate link."
  },
  {
    "fromId": "appr.werksteinhersteller",
    "toId": "de-ausbildung-baustoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing construction materials, including concrete and stone, hires this cast-stone apprenticeship. Baumaterialprüfer*in sits on this tester."
  },
  {
    "fromId": "appr.winzer",
    "toId": "de-ausbildung-weintechnologe",
    "strength": 1,
    "reason": "A broader option. The wine cellar hires this winegrowing apprenticeship. Kellermeister*in (technisch) sits on this technologist. Weinkellermeister*in sits on Önologe*in, a different record."
  },
  {
    "fromId": "appr.winzer",
    "toId": "de-cleanup2026-obstbaugaertner",
    "strength": 1,
    "reason": "A broader option. Fruit growing hires this winegrowing apprenticeship. Obstbauer*in and Obstgärtner*in sit on this grower. Landscape gardening is Garten- und Landschaftsbauer*in, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.winzer",
    "toId": "de-ausbildung-fachkraft-agrarservice",
    "strength": 1,
    "reason": "A broader option. Agricultural contracting and machinery service hire this winegrowing apprenticeship. Landmaschinenfachkraft sits on this specialist."
  },
  {
    "fromId": "appr.winzer",
    "toId": "de-ausbildung-brenner",
    "strength": 1,
    "reason": "A broader option. Distilling fruit and wine brandy hires this winegrowing apprenticeship. Destillateur*in sits on this distiller. Blending and finishing spirits stays on Destillateur*in, a different record."
  },
  {
    "fromId": "appr.winzer",
    "toId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "strength": 1,
    "reason": "A broader option. Vineyard advice hires this winegrowing apprenticeship. Berater*in für Weinbau sits on this adviser. Pflanzenschutzberater*in is general crop-protection advice and is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.winzer",
    "toId": "http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8",
    "strength": 1,
    "reason": "A broader option. The viticulture technician qualification hires this winegrowing apprenticeship. Weinbautechniker*in sits on this technician. Weinbauleiter*in is the vineyard manager and is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.zahnmedizinischer-fachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    "strength": 1,
    "reason": "A broader option. Reprocessing medical devices hires this dental-assistant apprenticeship. Desinfektionsassistent*in sits on this specialist. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.zahnmedizinischer-fachangestellter",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader option. Advising on medical devices, including dental products, hires this dental-assistant apprenticeship. Medizinprodukteberater*in sits on this adviser. The general field representative is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.zahnmedizinischer-fachangestellter",
    "toId": "de-ausbildung-sozialversicherungsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Statutory insurance administration, including health insurance, hires this dental-assistant apprenticeship. Sozialversicherungsfachkraft sits on this clerk. No dental-association clerk is stored. Insurance sales is Kaufmann/frau für Versicherungen und Finanzanlagen, a different record."
  },
  {
    "fromId": "appr.zahntechniker",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader option. Technical support for dental and other medical devices hires this dental-technology apprenticeship. Medizinprodukteberater*in sits on this adviser. Technical sales is Technische*r Vertriebsmitarbeiter*in, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.zimmerer",
    "toId": "de-cleanup2026-cnc-holztechniker",
    "strength": 1,
    "reason": "A broader option. CNC woodworking, including timber framing, hires this carpentry apprenticeship. CNC-Fachkraft für Holzbearbeitung sits on this technician. Abbund planning sits on Holzbautechniker*in, a separate link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.zimmerer",
    "toId": "de-ausbildung-trockenbaumonteur",
    "strength": 1,
    "reason": "A broader option. Drywall and interior fitting hire this carpentry apprenticeship. Trockenbauer*in and Innenausbauer*in sit on this fitter."
  },
  {
    "fromId": "appr.zimmerer",
    "toId": "de-ausbildung-geruestbauer",
    "strength": 1,
    "reason": "A broader option. Scaffolding hires this carpentry apprenticeship. Gerüstmonteur*in sits on this scaffolder. The excluded construction scaffolder is unused."
  },
  {
    "fromId": "appr.zimmerer",
    "toId": "de-ausbildung-fachkraft-holz-bautenschutz",
    "strength": 1,
    "reason": "A broader option. Wood and building protection hire this carpentry apprenticeship. Holzschutztechniker*in sits on this specialist. The three-year Holz- und Bautenschützer*in is a separate link."
  },
  {
    "fromId": "appr.zimmerer",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. The three-year wood and building protection trade, including repair of old buildings, hires this carpentry apprenticeship. Holzschutzfachkraft sits on this protector. The two-year Fachkraft is a separate link."
  },
  {
    "fromId": "appr.zimmerer",
    "toId": "de-cleanup2026-holzbautechniker",
    "strength": 1,
    "reason": "A broader option. The timber-construction technician qualification hires this carpentry apprenticeship. Techniker*in für Holzbau and Techniker*in für Abbund und Holzbauplanung sit on this technician. Holzbauingenieur*in is the engineer and is a different record. Zimmerermeister*in sits on Holzbau-Meister*in, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.zweiradmechatroniker",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "strength": 1,
    "reason": "A broader option. Motor-vehicle workshops hire this two-wheel apprenticeship. Kfz-Mechatroniker*in and Automechaniker*in sit on this mechanic. Fahrzeugtechniker*in also carries Kfz-Mechatroniker*in and is a different record."
  },
  {
    "fromId": "appr.zweiradmechatroniker",
    "toId": "de-ausbildung-land-und-baumaschinenmechatroniker",
    "strength": 1,
    "reason": "A broader option. Agricultural and construction machinery, including small engines, hire this two-wheel apprenticeship. Landmaschinenmechaniker*in and Baumaschinenmechatroniker*in sit on this mechanic."
  },
  {
    "fromId": "appr.baustoffpruefer",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader option. Geotechnical laboratories hire this testing apprenticeship. No soil tester is stored. Geotechniker*in sits on this technician. The environmental engineer and the environmental geologist also carry that name and are different records. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.baustoffpruefer",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader option. General materials testing, including a testing institute, hires this apprenticeship. Materialprüfer*in sits on this tester. The testing-institute employee is the same record. The ESCO materials tester is excluded. Werkstoffprüfer*in Keramik sits on Prüftechnolog*in Keramik, a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.baustoffpruefer",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader option. The construction-technician qualification hires this testing apprenticeship. Bautechniker*in is not stored separately. Techniker*in für Bau sits on this technician. This record also carries Bauleiter*in and is not a site-supervisor link. Holzbautechniker*in is timber construction and is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.bauzeichner",
    "toId": "de-ausbildung-technischer-systemplaner",
    "strength": 1,
    "reason": "A broader option. Systems drawing hires this construction-design apprenticeship. The steel-and-metal specialization is not stored separately. Systemplaner*in (CAD) sits on this planner. Metallbauer*in fabricates metal and is a different occupation. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bauzeichner",
    "toId": "de-cleanup2026-holzbautechniker",
    "strength": 1,
    "reason": "A broader option. Timber-construction planning hires this construction-design apprenticeship. No timber work planner is stored. Holzbau-Konstrukteur*in and Techniker*in für Abbund und Holzbauplanung sit on this technician. Zimmerer*in is site carpentry and is a different occupation. Holzbauingenieur*in is the degree and is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.bauzeichner",
    "toId": "de-cleanup2026-fassadenplaner",
    "strength": 1,
    "reason": "A broader option. Facade detailing hires this construction-design apprenticeship. Fassadenkonstrukteur*in sits on this planner. Fassadenmonteur*in installs facades and is a different occupation. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.bauzeichner",
    "toId": "de-cleanup2026-bim-manager",
    "strength": 1,
    "reason": "A broader option. Coordinating digital building models hires this construction-design apprenticeship. BIM-Koordinator*in sits on this manager. BIM-Berater*in is a different record. The adviser already advances to this manager, so that adviser is not a second link. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.bauwerksmechaniker-abbruch-betontrenntechnik",
    "toId": "de-ausbildung-holz-bautenschuetzer",
    "strength": 1,
    "reason": "A broader option. Concrete repair hires this demolition apprenticeship. No concrete repairer is stored. Bautenschutztechniker*in sits on this specialist. The two-year Fachkraft für Holz- und Bautenschutzarbeiten is the shorter record of the same trade and is not a second link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bauwerksmechaniker-abbruch-betontrenntechnik",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "strength": 1,
    "reason": "A broader option. Construction plant, including demolition excavators, hires this apprenticeship. Baumaschinenführer*in sits on this operator. The bulldozer operator also carries that name and is excluded. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bauwerksmechaniker-abbruch-betontrenntechnik",
    "toId": "http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b",
    "strength": 1,
    "reason": "A broader option. Licensed blasting hires this demolition apprenticeship. No separate blasting licence is stored. Abrissfachkraft sits on this shotfirer. Sprengstofftechniker*in is bomb disposal and is a different record. Bohr- und Sprengtechniker*in sits on Bergbauingenieur*in, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.bauwerksmechaniker-abbruch-betontrenntechnik",
    "toId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "strength": 1,
    "reason": "A broader option. Leading a demolition crew hires this apprenticeship. No construction foreman is stored. Abbruchvorarbeiter*in and Bauleiter*in sit on this master. Poliertechniker*in sits on Feinpolierer*in, a precision polisher and a different occupation. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.bergbautechnologe",
    "toId": "de-cleanup2026-tunnelbauer",
    "strength": 1,
    "reason": "A broader option. Tunnel construction hires this mining apprenticeship. No tunnel craft worker is stored under that title. The tunnel-boring-machine operator is excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.bergbautechnologe",
    "toId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "strength": 1,
    "reason": "A broader option. Processing stone, sand, and gravel hires this mining apprenticeship. Steinbruchtechniker*in sits on this mechanic. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bergbautechnologe",
    "toId": "de-ausbildung-aufbereitungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Mineral processing hires this mining apprenticeship. Rohstoffaufbereiter*in and Aufbereitungstechniker*in sit on this mechanic. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bergbautechnologe",
    "toId": "de-ausbildung-spezialtiefbauer",
    "strength": 1,
    "reason": "A broader option. Special foundations hire this mining apprenticeship. Gründungstechniker*in sits on this builder. Brunnenbauer*in is well drilling and sits on the stored drill operator, so that driller is not a second link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bergbautechnologe",
    "toId": "http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b",
    "strength": 1,
    "reason": "A broader option. Licensed drilling and blasting hire this mining apprenticeship. No blasting specialist is stored under that title. Sprengstofftechniker*in is bomb disposal and is a different record. Bohr- und Sprengtechniker*in sits on Bergbauingenieur*in, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.berufskraftfahrer",
    "toId": "de-ausbildung-fachkraft-kurier-express-post",
    "strength": 1,
    "reason": "A broader option. Courier and parcel delivery hire this driving apprenticeship. Zustellfachkraft sits on this specialist. Kaufmann/frau für Kurier-, Express- und Postdienstleistungen is the commercial apprenticeship and is not a second link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.berufskraftfahrer",
    "toId": "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    "strength": 1,
    "reason": "A broader option. Taxi and chauffeur work hire this driving apprenticeship. Privatfahrer*in and Chauffeur*in sit on this driver. The hearse driver, the train driver, and the tram controller also carry Taxifahrer*in and are excluded. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.berufskraftfahrer",
    "toId": "http://data.europa.eu/esco/occupation/39d7dca7-5e0b-4308-889e-9e3d22a3cb56",
    "strength": 1,
    "reason": "A broader option. Teaching professional drivers hires this driving apprenticeship. Berufskraftfahrlehrer*in sits on this instructor. Fahrlehrer*in also sits on Fahrschullehrer*in, which is the separate car-instruction link. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.berufskraftfahrer",
    "toId": "de-cleanup2026-fahrschullehrer",
    "strength": 1,
    "reason": "A broader option. Teaching car drivers hires this driving apprenticeship. Fahrlehrer*in and Kraftfahrzeug-Fahrlehrer*in sit on this instructor. Instruction of professional drivers stays on Fahrlehrer*in für Berufskraftfahrer*innen. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.bestattungsfachkraft",
    "toId": "http://data.europa.eu/esco/occupation/f7f8c077-26ec-455f-8311-aeafbc24d9a5",
    "strength": 1,
    "reason": "A broader option. Grief counselling hires this funeral apprenticeship. Trauerbegleiter*in sits on this counsellor. The funeral-home director also carries that title and is not a second link. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.bogenmacher",
    "toId": "de-ausbildung-geigenbauer",
    "strength": 1,
    "reason": "A broader option. Violin and other bowed-instrument making hire this bow-making apprenticeship. Streichinstrumentenbauer*in sits on this maker. The electronic-instrument maker also carries Geigenbauer*in and is excluded. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bogenmacher",
    "toId": "de-ausbildung-drechsler",
    "strength": 1,
    "reason": "A broader option. Wood turning hires this bow-making apprenticeship. Holzdrechsler*in sits on this turner. The ESCO woodturner is excluded. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bogenmacher",
    "toId": "de-ausbildung-musikfachhaendler",
    "strength": 1,
    "reason": "A broader option. Selling instruments hires this bow-making apprenticeship. Musikalienhändler*in and Instrumentenverkäufer*in sit on this merchant. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bootsbauer",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Interior joinery hires this boatbuilding apprenticeship. Yachtbauer*in already sits on this boat builder, so yacht building is not this link. Schreiner*in sits on this joiner. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bootsbauer",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Fiber-composite processing hires this boatbuilding apprenticeship. No boat laminator is stored. Bootsrumpf-Laminierer*in sits on the excluded fiberglass laminator. Kunststofftechniker*in sits on this technologist. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.bootsbauer",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Drives and onboard systems hire this boatbuilding apprenticeship. No marine mechanic is stored. Elektromechaniker*in sits on this technician. Yachttechnik*in sits on Schiffsingenieur*in, the ship's chief engineer and a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.edelsteinfasser",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader option. Goldsmithing hires this stone-setting apprenticeship. Goldschmied*in and Silberschmied*in sit on this smith. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.edelsteinfasser",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Engraving hires this stone-setting apprenticeship. Gravurtechniker*in and Metallgraveur*in sit on this engraver. Graveur*in für Schmuck sits on the excluded engraving-machine operator. Steingraveur*in sits on the excluded stonemason. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.edelsteinfasser",
    "toId": "de-ausbildung-feinpolierer",
    "strength": 1,
    "reason": "A broader option. Precision polishing hires this stone-setting apprenticeship. No jewelry polisher is stored on a usable record. Schmuckpolierer*in is excluded. Oberflächenveredler*in sits on this polisher. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.edelsteinschleifer",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Engraving hires this gem-cutting apprenticeship. No gem engraver is stored. Metallgraveur*in sits on this engraver. Steingraveur*in sits on the excluded stonemason. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.edelsteinschleifer",
    "toId": "de-ausbildung-edelsteinfasser",
    "strength": 1,
    "reason": "A broader option. Setting stones hires this gem-cutting apprenticeship. Schmuckfasser*in and Fasser*in (Schmuck) sit on this setter. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.edelsteinschleifer",
    "toId": "de-ausbildung-feinoptiker",
    "strength": 1,
    "reason": "A broader option. Precision optics hires this gem-cutting apprenticeship. Augenoptiker*in sits on Optometrist*in, a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.elektroniker-geraete-systeme",
    "toId": "de-cleanup2026-medizintechniker",
    "strength": 1,
    "reason": "A broader option. Servicing medical devices hires this device-electronics apprenticeship. Medizintechnische*r Servicetechniker*in and Medizinprodukte-Techniker*in sit on this technician. The consumer-electronics technician is excluded. No measurement-device technician is stored. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.elektroniker-geraete-systeme",
    "toId": "de-ausbildung-mikrotechnologe",
    "strength": 1,
    "reason": "A broader option. Microtechnology hires this device-electronics apprenticeship. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.elektroniker-geraete-systeme",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hires this device-electronics apprenticeship. Elektromechaniker*in sits on this technician. The ESCO mechatronics technician is excluded. Marine mechatronics sits on Schiffsingenieur*in, a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-arbeitsmarktdienstleistungen",
    "toId": "de-ausbildung-personaldienstleistungskaufmann",
    "strength": 1,
    "reason": "A broader option. Temporary staffing and placement hire this labour-market apprenticeship. Personalvermittler*in and Zeitarbeitskaufmann/frau sit on this clerk. The recruiting assistant is the same record. Sachbearbeiter*in für Zeitarbeit sits on Recruitingberater*in, a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-arbeitsmarktdienstleistungen",
    "toId": "de-cleanup2026-inklusionsberater",
    "strength": 1,
    "reason": "A broader option. Participation counselling hires this labour-market apprenticeship. No rehabilitation adviser is stored. Teilhabeberater*in sits on this adviser. Case Manager*in im Gesundheitswesen is healthcare and a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "de-ausbildung-fachkraft-kueche",
    "strength": 1,
    "reason": "A broader option. Kitchen work hires this gastronomy apprenticeship. Beikoch/-köchin sits on this specialist. Küchenfachkraft sits on Koch*in, the separate cook link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "de-ausbildung-koch",
    "strength": 1,
    "reason": "A broader option. Cooking hires this gastronomy apprenticeship. Küchenfachkraft and Restaurantkoch/Köchin sit on this cook. The commis sits on Fachkraft Küche, the separate kitchen link. The excluded cook record is unused. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "strength": 1,
    "reason": "A broader option. Restaurant service hires this gastronomy apprenticeship. Restaurantfachkraft (Service) sits on this specialist. Servicekraft Gastronomie already sits on this gastronomy apprenticeship. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "de-ausbildung-fachkraft-systemgastronomie",
    "strength": 1,
    "reason": "A broader option. Chain restaurants hire this gastronomy apprenticeship. Systemgastronomie-Fachkraft sits on this specialist. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "http://data.europa.eu/esco/occupation/bf7d8b16-4e2c-48ef-b44e-dc25b2d0ab61",
    "strength": 1,
    "reason": "A broader option. Coffee service hires this gastronomy apprenticeship. Kaffeebarkeeper*in sits on this barista. Barkeeper*in is already stored and is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "strength": 1,
    "reason": "A broader option. Hotel operations, including breakfast and the hotel restaurant, hire this gastronomy apprenticeship. Hotelfachkraft sits on this professional. Housekeeping is a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-gastronomie",
    "toId": "http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6",
    "strength": 1,
    "reason": "A broader option. Running a restaurant hires this gastronomy apprenticeship. Restaurantleiter*in für Speisen und Getränke sits on this manager. The record titled Restaurantleiter*in is excluded. The catalog role is seniority 5."
  },
  {
    "fromId": "appr.fachkraft-medien-informationsdienste",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A broader option. Library work hires this media and information apprenticeship. Bibliotheksassistent*in and Assistenzbibliothekar*in sit on this librarian. The later librarian qualification is the same record. The catalog role is seniority 5."
  },
  {
    "fromId": "appr.fachkraft-medien-informationsdienste",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader option. Archive work hires this media and information apprenticeship. Archivmitarbeiter*in and Archivfachkraft sit on this archivist. Archivar*in is the same record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fachkraft-medien-informationsdienste",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader option. Documentation hires this media and information apprenticeship. No media documentarian is stored separately. Dokumentar*in is this record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "strength": 1,
    "reason": "A broader option. Hotel operations, including the hotel restaurant, hire this restaurant apprenticeship. Hotelfachkraft sits on this professional. Banquet service already sits on this apprenticeship as Veranstaltungsservicekraft. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    "strength": 1,
    "reason": "A broader option. Leading the dining room hires this restaurant apprenticeship. Leitung Servicebereich sits on this head waiter. Maître d'hôtel sits on the excluded restaurant leader. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    "strength": 1,
    "reason": "A broader option. Wine service hires this restaurant apprenticeship. Wein-Sommelier*in sits on this sommelier. Wine service is the same record. The beer sommelier is excluded. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.fachkraft-wasserwirtschaft",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "strength": 1,
    "reason": "A broader option. Sewage treatment hires this water-management apprenticeship. Kläranlagenfachkraft and Abwassertechniker*in sit on this technologist. The sewage-plant operator record is excluded and is oil and gas work. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-wasserwirtschaft",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "strength": 1,
    "reason": "A broader option. Drinking-water supply hires this water-management apprenticeship. Wasserversorger*in and Trinkwassertechniker*in sit on this technologist. No Wasserwerker*in is stored. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-wasserwirtschaft",
    "toId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "strength": 1,
    "reason": "A broader option. Water-network work hires this water-management apprenticeship. Rohrnetztechniker*in sits on this technologist. Industrieanlagenbediener*in is the same record, so industrial wastewater is not a second link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-wasserwirtschaft",
    "toId": "http://data.europa.eu/esco/occupation/1ab184b6-de00-4476-ba1d-c6a71c668be3",
    "strength": 1,
    "reason": "A broader option. Running a water or wastewater plant hires this water-management apprenticeship. Bediener*in von Wasseranlagen and Techniker*in für Wasseraufbereitung sit on this manager. No waterworks control-room operator is stored. The gas control-room operator is excluded. The catalog role is seniority 5."
  },
  {
    "fromId": "appr.fachkraft-wasserwirtschaft",
    "toId": "de-ausbildung-wasserbauer",
    "strength": 1,
    "reason": "A broader option. Watercourse maintenance hires this water-management apprenticeship. Gewässerbauer*in sits on this builder. No watercourse-maintenance worker is stored separately. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fachkraft-wasserwirtschaft",
    "toId": "de-ausbildung-anlagenmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial pipe systems hire this water-management apprenticeship. No Rohrsystemtechnik mechanic is stored separately. Rohrleitungsbauer*in sits on this mechanic. The excluded plant mechanic builds boilers. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Running production machines hires this production-mechanic apprenticeship. Anlagenführer*in and Produktionsmaschinenführer*in sit on this operator. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. Setting up CNC machines hires this production-mechanic apprenticeship. CNC-Einrichter*in sits on this specialist. CNC-Fachkraft also sits on Zerspanungsmechaniker*in, the separate machining link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Machining hires this production-mechanic apprenticeship. CNC-Fachkraft and Dreh- und Frästechniker*in sit on this machinist. CNC-Einrichter*in sits on CNC-Fachkraft, the separate setter link. The excluded machining record is unused. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics production hires this production-mechanic apprenticeship. Kunststofftechniker*in sits on this technologist. Metal production is the machine-operator link and the industrial-mechanic link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "strength": 1,
    "reason": "A broader option. Glass production hires this production-mechanic apprenticeship. Glasverarbeitungstechniker*in sits on this process mechanic. Metal production is the machine-operator link and the industrial-mechanic link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Maintenance hires this production-mechanic apprenticeship. Techniker*in für Instandhaltung and Wartungstechniker*in sit on this technician. The maintenance manager is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial mechanics hires this production-mechanic apprenticeship. Betriebsmechaniker*in sits on this mechanic. Industriemechaniker*in (Fertigung) already sits on this production mechanic, so that variant is not this link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-ausbildung-mechatroniker",
    "strength": 1,
    "reason": "A broader option. Mechatronics hires this production-mechanic apprenticeship. Elektromechaniker*in sits on this technician. The ESCO mechatronics technician is excluded. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader option. Production planning hires this production-mechanic apprenticeship. Fertigungsplaner*in and Arbeitsplaner*in sit on this planner. No work-preparation clerk is stored separately. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.fertigungsmechaniker",
    "toId": "de-cleanup2026-industriemeister",
    "strength": 1,
    "reason": "A broader option. Industrial mastery hires this production-mechanic apprenticeship. Industriemeister*in Metall and Fertigungsmeister*in sit on this master. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fischwirt",
    "toId": "http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1",
    "strength": 1,
    "reason": "A broader option. Coastal fishing hires this fishery apprenticeship. Küstenfischermeister*in sits on this fisher. The record is a fishing-vessel skipper. Deep-sea fishing is excluded. No inland fisher is stored. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.fluggeraetmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/82d75f3b-644a-4582-ad6b-a2a1833e44cb",
    "strength": 1,
    "reason": "A broader option. Non-destructive testing hires this aircraft-mechanic apprenticeship. Techniker*in für zerstörungsfreie Prüfung sits on this specialist. Werkstoffprüfer*in is the materials-testing apprenticeship and a different record. The metal-products inspector is excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.forstwirt",
    "toId": "de-cleanup2026-baumpfleger",
    "strength": 1,
    "reason": "A broader option. Tree care hires this forestry apprenticeship. Baumkletterer*in sits on this arborist. The excluded arborist is unused. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.forstwirt",
    "toId": "de-cleanup2026-baumschulgaertner",
    "strength": 1,
    "reason": "A broader option. Tree-nursery work hires this forestry apprenticeship. Baumschulfachkraft and Gärtner*in im Baumschulbereich sit on this nursery gardener. No forestry nursery worker is stored separately. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.forstwirt",
    "toId": "de-ausbildung-gaertner",
    "strength": 1,
    "reason": "A broader option. Landscape maintenance hires this forestry apprenticeship. No landscape-maintenance worker is stored. Landschaftsgärtner*in sits on this landscaper. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.forstwirt",
    "toId": "de-ausbildung-revierjaeger",
    "strength": 1,
    "reason": "A broader option. Professional hunting hires this forestry apprenticeship. Wildhüter*in sits on this hunter. No hunting supervisor is stored separately. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.fotograf",
    "toId": "http://data.europa.eu/esco/occupation/6fed206a-ac4d-492b-a81a-5a3a0f2b67bc",
    "strength": 1,
    "reason": "A broader option. Camera operation and video hire this photography apprenticeship. Videograf*in sits on this camera operator. No camera assistant is stored. The excluded photographer also carries Videograf*in and is unused. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.friseur",
    "toId": "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    "strength": 1,
    "reason": "A broader option. Production hair and wigs hire this hairdressing apprenticeship. Performance-Friseur*in, Event-Friseur*in, and Perückenmacher*in sit on this stylist. The salon Hairstylist already sits on this hairdressing occupation. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.friseur",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "strength": 1,
    "reason": "A broader option. Makeup hires this hairdressing apprenticeship. Make-up-Artist*in sits on this makeup artist. Visagist*in also sits on Maskenbildner*in, the separate makeup apprenticeship. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.friseur",
    "toId": "de-ausbildung-maskenbildner",
    "strength": 1,
    "reason": "A broader option. Makeup for stage and screen hires this hairdressing apprenticeship. Visagist*in sits on this makeup artist. Make-up-Artist*in sits on Visagist*in, the separate makeup-artist link. Kosmetiker*in is beauty care and a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gaertner",
    "toId": "de-cleanup2026-greenkeeper",
    "strength": 1,
    "reason": "A broader option. Sports-turf care hires this landscaping apprenticeship. Golfplatzpfleger*in and Sportrasenpfleger*in sit on this greenkeeper. Leiter*in der Grünflächenpflege is the same record, so municipal green-space work is not a second link. The excluded garden worker also carries Greenkeeper*in and is unused. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.gaertner",
    "toId": "de-cleanup2026-friedhofsgaertner",
    "strength": 1,
    "reason": "A broader option. Cemetery gardening hires this landscaping apprenticeship. Gärtner*in für Friedhofspflege sits on this gardener. Friedhofsmitarbeiter*in is burial work and a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.gaertner",
    "toId": "de-ausbildung-wasserbauer",
    "strength": 1,
    "reason": "A broader option. Building ponds and watercourses hires this landscaping apprenticeship. Gewässerbauer*in sits on this builder. No pond builder is stored separately. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gebaeudereiniger",
    "toId": "de-cleanup2026-industriereiniger",
    "strength": 1,
    "reason": "A broader option. Industrial cleaning hires this building-cleaning apprenticeship. Anlagenreiniger*in and Maschinenreiniger*in sit on this cleaner. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gebaeudereiniger",
    "toId": "de-ausbildung-schaedlingsbekaempfer",
    "strength": 1,
    "reason": "A broader option. Pest control hires this building-cleaning apprenticeship. Kammerjäger*in sits on this controller. No disinfection specialist is stored. Desinfektionsassistent*in sits on medical-device reprocessing, a different occupation. The excluded pest controller is unused. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gebaeudereiniger",
    "toId": "http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b",
    "strength": 1,
    "reason": "A broader option. Facility caretaking hires this building-cleaning apprenticeship. Facility Hausmeister*in and Objektbetreuer*in sit on this caretaker. Gebäudereiniger*in also sits here, and the training occupation remains the separate cleaning record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.geigenbauer",
    "toId": "de-ausbildung-bogenmacher",
    "strength": 1,
    "reason": "A broader option. Bow making hires this violin-making apprenticeship. Streichbogenmacher*in sits on this maker. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.geigenbauer",
    "toId": "de-ausbildung-zupfinstrumentenmacher",
    "strength": 1,
    "reason": "A broader option. Plucked-instrument making hires this violin-making apprenticeship. Gitarrenbauer*in sits on this maker. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.geigenbauer",
    "toId": "de-ausbildung-musikfachhaendler",
    "strength": 1,
    "reason": "A broader option. Selling instruments hires this violin-making apprenticeship. Musikalienhändler*in and Instrumentenverkäufer*in sit on this merchant. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gestalter-visuelles-marketing",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Interior decoration hires this visual-marketing apprenticeship. Dekorateur*in (Innenraum) and Innenausstatter*in sit on this fitter. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gestalter-visuelles-marketing",
    "toId": "de-ausbildung-buehnenmaler-plastiker",
    "strength": 1,
    "reason": "A broader option. Painting scenery hires this visual-marketing apprenticeship. Bühnenbildmaler*in sits on this painter. Bühnenbildner*in sits on Requisitenbauer*in, the separate set-building link. No film set assistant is stored. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gestalter-visuelles-marketing",
    "toId": "http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c",
    "strength": 1,
    "reason": "A broader option. Building sets and props hires this visual-marketing apprenticeship. Bühnenbildner*in sits on this maker. Bühnenbildmaler*in sits on Bühnenmaler*in und -plastiker*in, the separate scenery-painting link. No film set assistant is stored. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.gestalter-visuelles-marketing",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Signs and advertising technology hire this visual-marketing apprenticeship. Werbetechniker*in and Schildermacher*in sit on this maker. Laser lettering sits on the excluded engraving-machine operator. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gestalter-visuelles-marketing",
    "toId": "de-cleanup2026-innenausbauer",
    "strength": 1,
    "reason": "A broader option. Interior fitting and shopfitting hire this visual-marketing apprenticeship. No store designer is stored. Innenausbauer*in also sits on the drywall fitter, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.gold-silberschmied",
    "toId": "de-ausbildung-edelsteinfasser",
    "strength": 1,
    "reason": "A broader option. Setting stones hires this goldsmithing apprenticeship. Schmuckfasser*in and Fasser*in (Schmuck) sit on this setter. Jewel mounting already sits on the stored jeweler. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.gold-silberschmied",
    "toId": "de-ausbildung-graveur",
    "strength": 1,
    "reason": "A broader option. Engraving hires this goldsmithing apprenticeship. Metallgraveur*in and Gravurtechniker*in sit on this engraver. Graveur*in für Schmuck sits on the excluded engraving-machine operator. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.handzuginstrumentenmacher",
    "toId": "de-ausbildung-musikfachhaendler",
    "strength": 1,
    "reason": "A broader option. Selling instruments hires this free-reed instrument apprenticeship. Musikalienhändler*in and Instrumentenverkäufer*in sit on this merchant. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.hauswirtschafter",
    "toId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "strength": 1,
    "reason": "A broader option. Leading housekeeping in an institution hires this home-economics apprenticeship. Leitende Hauswirtschaftskraft and Hauswirtschaftsmanager*in sit on this lead. Haushaltsmanager*in already sits on this home-economics occupation. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.hauswirtschafter",
    "toId": "de-ausbildung-textilreiniger",
    "strength": 1,
    "reason": "A broader option. Textile care hires this home-economics apprenticeship. Textilpfleger*in and Chemischreiniger*in sit on this cleaner. Wäscherei-Mitarbeiter*in sits on the laundry manager, a different record. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.holzbearbeitungsmechaniker",
    "toId": "de-cleanup2026-holzwerkstofftechniker",
    "strength": 1,
    "reason": "A broader option. Wood-based panels hire this wood-machining apprenticeship. Plattenwerkstofftechniker*in sits on this technician. Techniker*in für Holzwerkstoffe also sits on Holztechniker*in, the separate wood-technician link. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.holzbearbeitungsmechaniker",
    "toId": "de-cleanup2026-holztechniker",
    "strength": 1,
    "reason": "A broader option. Wood technology hires this wood-machining apprenticeship. Techniker*in für Holzwerkstoffe sits on this technician. Plattenwerkstofftechniker*in sits on Holzwerkstofftechniker*in, the separate panel link. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.holzbearbeitungsmechaniker",
    "toId": "de-cleanup2026-holzbautechniker",
    "strength": 1,
    "reason": "A broader option. Timber-frame cutting and planning hire this wood-machining apprenticeship. Techniker*in für Abbund und Holzbauplanung sits on this technician. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.holzbearbeitungsmechaniker",
    "toId": "de-ausbildung-holzmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial furniture making hires this wood-machining apprenticeship. Holzverarbeitungsspezialist*in sits on this mechanic. Möbeltischler*in sits on Tischler*in, the joiner and a different occupation. No furniture production worker is stored separately. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.holzbearbeitungsmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "strength": 1,
    "reason": "A broader option. Inspecting wood products hires this wood-machining apprenticeship. Qualitätsprüfer*in für Holz sits on this inspector. The wood-based-panel inspector is excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.holzblasinstrumentenmacher",
    "toId": "de-ausbildung-musikfachhaendler",
    "strength": 1,
    "reason": "A broader option. Selling instruments hires this woodwind-making apprenticeship. Musikalienhändler*in and Instrumentenverkäufer*in sit on this merchant. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.holzblasinstrumentenmacher",
    "toId": "de-ausbildung-metallblasinstrumentenmacher",
    "strength": 1,
    "reason": "A broader option. Brass-instrument making hires this woodwind-making apprenticeship. Blechblasinstrumentenmacher*in sits on this maker. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.holzmechaniker",
    "toId": "de-ausbildung-fachkraft-moebel-kuechen-umzugsservice",
    "strength": 1,
    "reason": "A broader option. Fitting furniture and kitchens hires this wood-mechanic apprenticeship. Möbelmonteur*in and Küchenmonteur*in sit on this fitter, so the kitchen fitter is not a second link. The excluded furniture fitter is unused. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.holzmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "strength": 1,
    "reason": "A broader option. Installing windows hires this wood-mechanic apprenticeship. Fenstertechniker*in sits on this installer. Auto-glass installation also sits here. No door installer is stored. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.holzmechaniker",
    "toId": "de-cleanup2026-innenausbauer",
    "strength": 1,
    "reason": "A broader option. Interior fitting hires this wood-mechanic apprenticeship. Innenausbaumonteur*in sits on this fitter. Innenausbauer*in also sits on the drywall fitter, a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.holzmechaniker",
    "toId": "de-ausbildung-parkettleger",
    "strength": 1,
    "reason": "A broader option. Laying parquet hires this wood-mechanic apprenticeship. Bodenleger*in (Holz) and Parkettfachkraft sit on this layer. The general floor layer is the separate floor-laying link. The excluded parquet layer is unused. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.holzmechaniker",
    "toId": "de-ausbildung-bodenleger",
    "strength": 1,
    "reason": "A broader option. Laying floors hires this wood-mechanic apprenticeship. Bodenverleger*in sits on this layer. Parquet sits on Parkettleger*in, which is the separate parquet link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.holzmechaniker",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this wood-mechanic apprenticeship. Schreiner*in and Möbeltischler*in sit on this joiner. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.hotelfachmann-frau",
    "toId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "strength": 1,
    "reason": "A broader option. Restaurant service hires this hotel apprenticeship. Restaurantfachkraft (Service) sits on this specialist. Veranstaltungsservicekraft is the same record, so hotel banquet service is not a second link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.hotelfachmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "strength": 1,
    "reason": "A broader option. Hotel concierge work hires this hotel apprenticeship. Concierge and Gästeconcierge sit on this concierge. The catalog role is seniority 1."
  },
  {
    "fromId": "appr.hotelfachmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "strength": 1,
    "reason": "A broader option. Night audit hires this hotel apprenticeship. Nachtkundenbetreuer*in and Nachtkundenbuchhalter*in sit on this auditor. No night porter is stored separately. The catalog role is seniority 1."
  },
  {
    "fromId": "appr.hotelfachmann-frau",
    "toId": "de-cleanup2026-housekeeping-mitarbeiter",
    "strength": 1,
    "reason": "A broader option. Hotel housekeeping hires this hotel apprenticeship. Zimmerreiniger*in im Hotel and Hotelfachkraft Housekeeping sit on this housekeeper. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.hotelfachmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "strength": 1,
    "reason": "A broader option. Guest entertainment hires this hotel apprenticeship. Unterhaltungsmitarbeiter*in auf Kreuzfahrten and Unterhaltungsmitarbeiter*in im Resort sit on this host. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.immobilienkaufmann-frau",
    "toId": "de-cleanup2026-immobilienverwalter",
    "strength": 1,
    "reason": "A broader option. Rental and condominium management hire this property apprenticeship. Mietverwalter*in and WEG-Verwalter*in sit on this manager. The generic Immobilienverwalter*in already sits on this property apprenticeship. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.immobilienkaufmann-frau",
    "toId": "de-cleanup2026-facility-manager",
    "strength": 1,
    "reason": "A broader option. Facility management hires this property apprenticeship. Gebäudemanagement-Manager*in and Technische*r Gebäudemanager*in sit on this manager. The ESCO facility manager is the same occupation, not a second link. Hausmeister*in also carries a facility title and is the caretaker, a different record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.immobilienkaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5",
    "strength": 1,
    "reason": "A broader option. Property valuation hires this property apprenticeship. Techniker*in für Immobilienbewertung and Immobiliengutachter*in sit on this valuer. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.karosserie-fahrzeugbaumechaniker",
    "toId": "de-ausbildung-fahrzeuglackierer",
    "strength": 1,
    "reason": "A broader option. Vehicle painting hires this bodywork apprenticeship. Autolackierer*in and Karosserie-Lackierer*in sit on this painter. The transport painter is excluded. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.kaufmann-frau-hotelmanagement",
    "toId": "http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f",
    "strength": 1,
    "reason": "A broader option. Hospitality revenue management hires this hotel-management apprenticeship. Yield Manager*in im Gastgewerbe sits on this manager. No revenue assistant is stored separately. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.kaufmann-frau-hotelmanagement",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A broader option. Managing events hires this hotel-management apprenticeship. No hotel conference manager is stored. The banquet manager is excluded. The sports event manager is a different record. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.kaufmann-frau-verkehrsservice",
    "toId": "de-cleanup2026-mobilitaetsberater",
    "strength": 1,
    "reason": "A broader option. Mobility advice hires this passenger-service apprenticeship. Verkehrsberater*in and Berater*in für betriebliches Mobilitätsmanagement sit on this adviser. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.kaufmann-frau-verkehrsservice",
    "toId": "de-cleanup2026-oepnv-planer",
    "strength": 1,
    "reason": "A broader option. Local-transport planning hires this passenger-service apprenticeship. Fahrplanplaner*in and Nahverkehrsplaner*in sit on this planner. Rail timetable planning sits on Bahnverkehrsplaner*in, the separate rail link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.kaufmann-frau-verkehrsservice",
    "toId": "de-cleanup2026-bahnverkehrsplaner",
    "strength": 1,
    "reason": "A broader option. Rail timetable planning hires this passenger-service apprenticeship. Fahrplanplaner*in Bahn and Zuglaufplaner*in sit on this planner. Local-transport planning sits on ÖPNV-Planer*in, the separate transit link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.kaufmann-frau-verkehrsservice",
    "toId": "de-ausbildung-eisenbahner-zugverkehrssteuerung",
    "strength": 1,
    "reason": "A broader option. Train dispatching hires this passenger-service apprenticeship. Fahrdienstleiter*in and Zugdisponent*in sit on this railway operator. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.kaufmann-frau-gesundheitswesen",
    "toId": "de-ausbildung-sozialversicherungsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Social-insurance administration hires this health-services apprenticeship. Sozialversicherungsfachkraft sits on this clerk. No separate health-insurance benefits clerk is stored. The health-insurance adviser sits on the excluded social-insurance administrator. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.klavier-cembalobauer",
    "toId": "de-ausbildung-musikfachhaendler",
    "strength": 1,
    "reason": "A broader option. Selling instruments hires this piano-making apprenticeship. Musikalienhändler*in and Instrumentenverkäufer*in sit on this merchant. No piano salesperson is stored separately. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.konditor",
    "toId": "de-ausbildung-suesswarentechnologe",
    "strength": 1,
    "reason": "A broader option. Industrial confectionery production hires this pastry apprenticeship. Süßwarenhersteller*in and Konfekttechniker*in sit on this technologist. Fine baking stays with this pastry occupation. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.land-und-baumaschinenmechatroniker",
    "toId": "de-cleanup2026-nutzfahrzeugtechniker",
    "strength": 1,
    "reason": "A broader option. Commercial-vehicle workshops hire this agricultural and construction machinery apprenticeship. Nutzfahrzeugmechatroniker*in and Lkw-Techniker*in sit on this technician. No municipal-vehicle technician is stored. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.land-und-baumaschinenmechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/6eb85dd0-1188-4081-bf54-1345fb5de3ca",
    "strength": 1,
    "reason": "A broader option. Biogas plant work hires this agricultural and construction machinery apprenticeship. Techniker*in für Biogasanlagen sits on this technician. Precision farming sits on Precision-Farming-Spezialist*in, the separate specialist link. The agricultural technician record is research, aquaculture, and biotechnology, a different occupation. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.land-und-baumaschinenmechatroniker",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "strength": 1,
    "reason": "A broader option. Precision farming hires this agricultural and construction machinery apprenticeship. Fachkraft für digitale Landwirtschaft and Berater*in für Präzisionslandwirtschaft sit on this specialist. GPS systems are not stored separately. Biogas sits on Biogas-Techniker*in, the separate plant link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.land-und-baumaschinenmechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    "strength": 1,
    "reason": "A broader option. Forestry machinery hires this agricultural and construction machinery apprenticeship. Forstmaschinenmechaniker*in and Forstmaschinenreparateur*in sit on this operator. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.leichtflugzeugbauer",
    "toId": "de-ausbildung-fluggeraetmechaniker",
    "strength": 1,
    "reason": "A broader option. Aircraft maintenance hires this light-aircraft building apprenticeship. Flugzeugmechaniker*in and Luftfahrzeugmechaniker*in sit on this mechanic. Light-aircraft maintenance stays with this builder. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.luftverkehrskaufmann",
    "toId": "de-ausbildung-servicekaufmann-luftverkehr",
    "strength": 1,
    "reason": "A broader option. Airport passenger service hires this aviation commercial apprenticeship. Flughafendienstkaufmann/frau sits on this clerk. Luftverkehrskaufmann/frau also sits on this record. No check-in agent is stored separately. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.luftverkehrskaufmann",
    "toId": "de-cleanup2026-flugzeugabfertiger",
    "strength": 1,
    "reason": "A broader option. Aircraft ground handling hires this aviation commercial apprenticeship. Ramp Agent and Vorfeldmitarbeiter*in sit on this handler. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.luftverkehrskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7",
    "strength": 1,
    "reason": "A broader option. Flight operations and dispatch hire this aviation commercial apprenticeship. Luftfahrt-Dispatch-Beauftragte*r and Flugbesatzungsbeauftragte*r sit on this officer, so crew planning is not a second link. The airline dispatcher is the separate dispatcher link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.luftverkehrskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/6e785f05-969e-4940-aedb-d0f896bb0230",
    "strength": 1,
    "reason": "A broader option. Airline dispatch hires this aviation commercial apprenticeship. Flugdisponent*in and Disponent*in für Fluggesellschaften sit on this dispatcher. Flight operations sit on Flugoperationsbeauftragte*r, the separate operations link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.manufakturporzellanmaler",
    "toId": "de-ausbildung-glasveredler",
    "strength": 1,
    "reason": "A broader option. Finishing glass hires this manufactory porcelain painter. Glasbearbeiter*in and Glasoberflächenveredler*in sit on this finisher. Glasmaler*in is already the stored glass and porcelain painter. The excluded glass beveller and glass polisher also carry Glasveredler*in and are unused. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. CNC machining hires this machine-operating apprenticeship. CNC-Bediener*in, CNC-Fräser*in, and Techniker*in für numerisch gesteuerte Drehmaschinen sit on this operator. Turning and milling also sit on Zerspanungsmechaniker*in, the separate machining link. CNC-Einrichter*in sits here, so machine setting is not a second link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Turning and milling hire this machine-operating apprenticeship. Dreh- und Frästechniker*in sits on this machinist. The CNC operator titles sit on CNC-Fachkraft, the separate CNC link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "strength": 1,
    "reason": "A broader option. Food production hires this machine-operating apprenticeship. Lebensmittelproduktionsfachkraft sits on this specialist. The filling and packaging operator is excluded. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-produktionsfachkraft-chemie",
    "strength": 1,
    "reason": "A broader option. Chemical plant operation hires this machine-operating apprenticeship. Chemieanlagenführer*in sits on this production worker. Plastics processing sits on Kunststoff- und Kautschuktechnologe*in, the separate plastics link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing hires this machine-operating apprenticeship. Kunststofftechniker*in sits on this technologist. Chemical plant operation sits on Produktionsfachkraft Chemie, the separate chemical link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-medientechnologe-druck",
    "strength": 1,
    "reason": "A broader option. Print production hires this machine-operating apprenticeship. Drucker*in and Offsetdrucker*in sit on this printer. Paper-machine operation sits on Papiertechnolog*in, the separate paper link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-papiertechnologe",
    "strength": 1,
    "reason": "A broader option. Paper-machine operation hires this machine-operating apprenticeship. Papiermaschinenführer*in sits on this technologist. Print production sits on Medientechnolog*in Druck, the separate print link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.maskenbildner",
    "toId": "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    "strength": 1,
    "reason": "A broader option. Wigs and performance hair hire this makeup apprenticeship. Perückenmacher*in, Haarteilmacher*in, and Performance-Friseur*in sit on this stylist. Film and stage hair is the same record, not a second link. The catalog role is seniority 4."
  },
  {
    "fromId": "appr.maskenbildner",
    "toId": "de-cleanup2026-beauty-berater",
    "strength": 1,
    "reason": "A broader option. Cosmetics advice hires this makeup apprenticeship. Kosmetikberater*in and Kosmetikfachberater*in sit on this adviser. No makeup-brand trainer is stored separately. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.massschneider",
    "toId": "de-ausbildung-aenderungsschneider",
    "strength": 1,
    "reason": "A broader option. Alterations hire this bespoke-tailoring apprenticeship. Änderungsnäher*in sits on this tailor. The excluded alteration tailor is unused. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.massschneider",
    "toId": "http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20",
    "strength": 1,
    "reason": "A broader option. Pattern making hires this bespoke-tailoring apprenticeship. Musterer*in für Bekleidung and CAD-Musterer*in für Bekleidung sit on this technician, so the industrial pattern cutter is not a second link. Shoe pattern making also sits here. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.medientechnologe-siebdruck",
    "toId": "http://data.europa.eu/esco/occupation/54ffd31f-ed90-4af4-b877-cd246351ad39",
    "strength": 1,
    "reason": "A broader option. Prepress hires this screen-printing apprenticeship. Techniker*in für Druckvorbereitung and Prepress-Techniker*in sit on this operator. No stencil maker is stored separately. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.medientechnologe-siebdruck",
    "toId": "http://data.europa.eu/esco/occupation/6175b828-026d-4fb4-8be7-418394e1add0",
    "strength": 1,
    "reason": "A broader option. Digital printing hires this screen-printing apprenticeship. Digitaldruckmaschinenbediener*in and Digitaldrucker*in im Großformat sit on this printer. The large-format flexo printer is excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.medientechnologe-siebdruck",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "strength": 1,
    "reason": "A broader option. Sign and advertising making hire this screen-printing apprenticeship. Werbetechniker*in and Schildermacher*in sit on this maker. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.metallbauer",
    "toId": "de-ausbildung-fassadenmonteur",
    "strength": 1,
    "reason": "A broader option. Facade installation hires this metal-construction apprenticeship. Fassadenbauer*in and Gebäudehüllenmonteur*in sit on this fitter. Metal windows sit on Fensterbauer*in, the separate window link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.metallbauer",
    "toId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "strength": 1,
    "reason": "A broader option. Installing windows hires this metal-construction apprenticeship. Fenstertechniker*in sits on this installer. Auto-glass installation also sits here. No metal-door installer is stored. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.metallbauer",
    "toId": "de-ausbildung-metallbildner",
    "strength": 1,
    "reason": "A broader option. Decorative metalwork hires this metal-construction apprenticeship. Metallgestalter*in and Kunstschmied*in sit on this metalworker. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.metallblasinstrumentenmacher",
    "toId": "de-ausbildung-feinpolierer",
    "strength": 1,
    "reason": "A broader option. Polishing and surface finishing hire this brass-instrument apprenticeship. Oberflächenveredler*in sits on this polisher. Silvering sits on Oberflächenbeschichter*in, the separate coating link. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.metallblasinstrumentenmacher",
    "toId": "de-ausbildung-oberflaechenbeschichter",
    "strength": 1,
    "reason": "A broader option. Electroplating hires this brass-instrument apprenticeship. Galvaniseur*in sits on this coater. Polishing sits on Feinpolierer*in, the separate polishing link. The electroplater record is excluded. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.metallblasinstrumentenmacher",
    "toId": "de-ausbildung-musikfachhaendler",
    "strength": 1,
    "reason": "A broader option. Selling instruments hires this brass-instrument apprenticeship. Musikalienhändler*in and Instrumentenverkäufer*in sit on this merchant. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.ofen-und-luftheizungsbauer",
    "toId": "de-ausbildung-feuerungs-schornsteinbauer",
    "strength": 1,
    "reason": "A broader option. Furnace and chimney building hire this stove-building apprenticeship. Feuerungsbauer*in and Schornsteinbauer*in sit on this builder. No refractory specialist is stored. The chimney sweep is a different occupation. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.orgelbauer",
    "toId": "de-ausbildung-holzmechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial wood processing hires this organ-building apprenticeship. Holzverarbeitungsspezialist*in sits on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.orgelbauer",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this organ-building apprenticeship. Schreiner*in and Möbeltischler*in sit on this joiner, so the carpenter is not a second link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.orgelbauer",
    "toId": "de-ausbildung-klavier-cembalobauer",
    "strength": 1,
    "reason": "A broader option. Keyboard-instrument making hires this organ-building apprenticeship. Klavierbauer*in and Cembalobauer*in sit on this maker. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.orgelbauer",
    "toId": "de-ausbildung-holzbildhauer",
    "strength": 1,
    "reason": "A broader option. Wood carving hires this organ-building apprenticeship. Holzschnitzer*in and Bildhauer*in Holz sit on this carver. The general sculptor also carries Holzbildhauer*in and is the separate sculptor link. The excluded wood carver is unused. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.orgelbauer",
    "toId": "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    "strength": 1,
    "reason": "A broader option. Sculpture hires this organ-building apprenticeship. Holzbildhauer*in sits on this sculptor, together with clay, stone, and metal sculpture. The wood-carving apprenticeship is the separate carving link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.pharmakant",
    "toId": "de-ausbildung-chemikant",
    "strength": 1,
    "reason": "A broader option. Chemical plant operation hires this pharmaceutical-production apprenticeship. Anlagenfahrer*in Chemie and Verfahrenstechniker*in Chemie sit on this chemical worker. The chemical production specialist is the separate production link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.pharmakant",
    "toId": "de-ausbildung-produktionsfachkraft-chemie",
    "strength": 1,
    "reason": "A broader option. Chemical production hires this pharmaceutical-production apprenticeship. Chemieanlagenführer*in sits on this production worker. The chemical plant worker is the separate chemical-worker link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.pharmakant",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production plant hires this pharmaceutical-production apprenticeship. Anlagenführer*in and Produktionsmaschinenführer*in sit on this operator. Pharmaceutical production already sits on the stored process technician. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.pharmakant",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality hires this pharmaceutical-production apprenticeship. Spezialist*in für pharmazeutische Qualitätskontrolle and Qualitätsprüfer*in für Pharmazeutika sit on this specialist, so pharmaceutical quality assurance is not a second link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.praezisionswerkzeugmechaniker",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Toolmaking hires this precision-tool apprenticeship. Werkzeugbauer*in sits on this toolmaker. Precision toolmaking stays with this occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.praezisionswerkzeugmechaniker",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Turning and milling hire this precision-tool apprenticeship. Dreh- und Frästechniker*in sits on this machinist. CNC work is already the stored CNC operator. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.praezisionswerkzeugmechaniker",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial maintenance and machine building hire this precision-tool apprenticeship. Betriebsmechaniker*in sits on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.produktionsmechaniker-textil",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production plant hires this textile-production apprenticeship. Anlagenführer*in and Produktionsmaschinenführer*in sit on this operator. Textile machine operation stays with this occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.produktionsmechaniker-textil",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial maintenance and machine building hire this textile-production apprenticeship. Betriebsmechaniker*in sits on this mechanic. Plant maintenance is the separate maintenance link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.produktionsmechaniker-textil",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Maintaining production plant hires this textile-production apprenticeship. Wartungstechniker*in and Technische*r Servicetechniker*in für Produktionsanlagen sit on this technician. The vehicle-production maintenance title is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.produktpruefer-textil",
    "toId": "de-ausbildung-textillaborant",
    "strength": 1,
    "reason": "A broader option. Textile laboratory work hires this textile-inspection apprenticeship. Textilprüfer*in (Labor) and Textilanalytiker*in sit on this laboratory worker. Fabric inspection stays with this occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.produktpruefer-textil",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "strength": 1,
    "reason": "A broader option. Textile quality inspection hires this textile-inspection apprenticeship. Qualitätsprüfer*in für Textilien and Textilqualitätskontrolleur*in sit on this inspector, so textile quality assurance is not a second link. The stored clothing-process technician is a different record. The catalog role is seniority 5."
  },
  {
    "fromId": "appr.produktveredler-textil",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production plant hires this textile-finishing apprenticeship. Anlagenführer*in and Produktionsmaschinenführer*in sit on this operator. Textile finishing stays with this occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.produktveredler-textil",
    "toId": "de-ausbildung-oberflaechenbeschichter",
    "strength": 1,
    "reason": "A broader option. Surface coating hires this textile-finishing apprenticeship. Beschichtungstechniker*in and Galvaniseur*in sit on this coater, so the surface coater is not a second link. The electroplater record is excluded. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.produktveredler-textil",
    "toId": "de-ausbildung-produktionsfachkraft-chemie",
    "strength": 1,
    "reason": "A broader option. Chemical production hires this textile-finishing apprenticeship. Chemieanlagenführer*in sits on this production worker. Textile dyeing stays with this occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-ausbildung-bodenleger",
    "strength": 1,
    "reason": "A broader option. Laying floors hires this interior-decoration apprenticeship. Bodenverleger*in sits on this layer. Parquet sits on Parkettleger*in, a different record. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-ausbildung-polsterer",
    "strength": 1,
    "reason": "A broader option. Upholstery hires this interior-decoration apprenticeship. Möbelpolsterer*in sits on this upholsterer. Curtain and decoration sewing is the separate sewing link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-ausbildung-sattler",
    "strength": 1,
    "reason": "A broader option. Saddlery and leather goods hire this interior-decoration apprenticeship. Lederwarenmacher*in sits on this saddler. Vehicle interiors are the separate vehicle-interior link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-ausbildung-fahrzeuginterieur-mechaniker",
    "strength": 1,
    "reason": "A broader option. Vehicle interiors hire this interior-decoration apprenticeship. Innenausstatter*in Fahrzeugtechnik and Fahrzeuginnenraum-Monteur*in sit on this fitter. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    "strength": 1,
    "reason": "A broader option. Sun-protection systems hire this interior-decoration apprenticeship. Sonnenschutztechniker*in sits on this mechatronic. The sun-protection maker is excluded. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-ausbildung-polster-und-dekorationsnaeher",
    "strength": 1,
    "reason": "A broader option. Sewing decoration hires this interior-decoration apprenticeship. Dekorationsnäher*in sits on this sewer. No curtain maker is stored separately. Upholstery sits on Polsterer*in, the separate upholstery link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.raumausstatter",
    "toId": "de-ausbildung-fachkraft-moebel-kuechen-umzugsservice",
    "strength": 1,
    "reason": "A broader option. Fitting furniture hires this interior-decoration apprenticeship. Möbelmonteur*in and Küchenmonteur*in sit on this fitter. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.schifffahrtskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "strength": 1,
    "reason": "A broader option. Freight forwarding hires this shipping commercial apprenticeship. Speditionskaufmann/frau sits on this clerk. The forwarding manager is a different record. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.schifffahrtskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "strength": 1,
    "reason": "A broader option. Wholesale and foreign trade hire this shipping commercial apprenticeship. Außenhandelskaufmann/frau and Großhandelskaufmann/frau sit on this clerk, so import and export work is not a second link. The import-export manager is a different record. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.schifffahrtskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "strength": 1,
    "reason": "A broader option. Office administration hires this shipping commercial apprenticeship. No shipping-office clerk is stored separately. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.schifffahrtskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader option. Freight dispatch hires this shipping commercial apprenticeship. Disponent*in and Frachtdisponent*in sit on this dispatcher. Air-freight dispatch also sits here. The rail and aircraft dispatchers are different records. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.schifffahrtskaufmann",
    "toId": "de-ausbildung-fachkraft-hafenlogistik",
    "strength": 1,
    "reason": "A broader option. Port logistics hire this shipping commercial apprenticeship. Hafenlogistiker*in and Umschlagfachkraft Hafen sit on this specialist. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.servicekraft-schutz-sicherheit",
    "toId": "de-ausbildung-fachkraft-schutz-sicherheit",
    "strength": 1,
    "reason": "A broader option. Qualified security work hires this security apprenticeship. Sicherheitsfachkraft and Sicherheitsdienstmitarbeiter*in sit on this specialist. Close protection also carries Sicherheitsmitarbeiter*in and is a different occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production plant hires this stamping-and-forming apprenticeship. Anlagenführer*in and Produktionsmaschinenführer*in sit on this operator. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial maintenance and machine building hire this stamping-and-forming apprenticeship. Betriebsmechaniker*in sits on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Toolmaking hires this stamping-and-forming apprenticeship. Werkzeugbauer*in sits on this toolmaker. Stamping-tool titles sit only on the excluded toolmaker. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Turning and milling hire this stamping-and-forming apprenticeship. Dreh- und Frästechniker*in sits on this machinist. CNC-Fachkraft also sits here and is the separate CNC link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "de-ausbildung-fachkraft-metalltechnik",
    "strength": 1,
    "reason": "A broader option. General metalworking hires this stamping-and-forming apprenticeship. Metallfachkraft and Metallbearbeiter*in sit on this metalworker. Forming and wire work is not stored as a separate specialization. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "de-ausbildung-produktionstechnologe",
    "strength": 1,
    "reason": "A broader option. Production technology hires this stamping-and-forming apprenticeship. Fertigungstechnolog*in and Produktionstechniker*in sit on this technologist. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.stanz-und-umformmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    "strength": 1,
    "reason": "A broader option. CNC machining hires this stamping-and-forming apprenticeship. CNC-Einrichter*in and CNC-Bediener*in sit on this operator. CNC-Fachkraft also sits on Zerspanungsmechaniker*in, the separate machining link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.technischer-konfektionaer",
    "toId": "de-ausbildung-textil-und-modenaeher",
    "strength": 1,
    "reason": "A broader option. Garment sewing hires this technical-textile apprenticeship. Näher*in and Textilnäher*in sit on this sewer. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-konfektionaer",
    "toId": "de-ausbildung-textil-und-modeschneider",
    "strength": 1,
    "reason": "A broader option. Garment cutting hires this technical-textile apprenticeship. Schneider*in and Modeschneider*in sit on this cutter. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-konfektionaer",
    "toId": "de-ausbildung-polsterer",
    "strength": 1,
    "reason": "A broader option. Upholstery hires this technical-textile apprenticeship. Möbelpolsterer*in sits on this upholsterer. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-konfektionaer",
    "toId": "de-ausbildung-raumausstatter",
    "strength": 1,
    "reason": "A broader option. Fitting rooms with textiles hires this technical-textile apprenticeship. Innenausstatter*in sits on this decorator. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-konfektionaer",
    "toId": "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    "strength": 1,
    "reason": "A broader option. Sun-protection installation hires this technical-textile apprenticeship. Sonnenschutztechniker*in and Rollladenbauer*in sit on this mechatronic. No awning or tarp fitter is stored under that name. The sun-protection maker is excluded. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-modellbauer",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Tool and mould making hire this model-building apprenticeship. Werkzeugbauer*in sits on this toolmaker. Mould-making titles sit on excluded records. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-modellbauer",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this model-building apprenticeship. Feinmechaniker*in and Präzisionsmechaniker*in sit on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-modellbauer",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "strength": 1,
    "reason": "A broader option. Plastics processing hires this model-building apprenticeship. Kunststofftechniker*in sits on this technologist. The plastics-moulder record is excluded. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-modellbauer",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "strength": 1,
    "reason": "A broader option. CAD construction hires this model-building apprenticeship. Konstrukteur*in (CAD) sits on this designer. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-produktdesigner",
    "toId": "de-ausbildung-technischer-systemplaner",
    "strength": 1,
    "reason": "A broader option. Planning building and equipment systems hires this product-design apprenticeship. Systemplaner*in (CAD) sits on this planner. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-produktdesigner",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 1,
    "reason": "A broader option. Mechanical design engineering hires this product-design apprenticeship. Konstruktionsingenieur*in Maschinenbau and Entwicklungsingenieur*in Maschinenbau sit on this engineer. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.technischer-produktdesigner",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader option. Technical documentation hires this product-design apprenticeship. Technische*r Redakteur*in and Spezialist*in für technische Dokumentation sit on this communicator. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.technischer-systemplaner",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "strength": 1,
    "reason": "A broader option. Product design and CAD construction hire this system-planning apprenticeship. Konstrukteur*in (CAD) sits on this designer, so the CAD constructor is not a second link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.technischer-systemplaner",
    "toId": "de-cleanup2026-fachplaner-tga",
    "strength": 1,
    "reason": "A broader option. Building-services planning hires this system-planning apprenticeship. Fachplaner*in Gebäudetechnik and Ingenieur*in für technische Gebäudeausrüstung sit on this planner, so the building-services engineer is not a second link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.technischer-systemplaner",
    "toId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "strength": 1,
    "reason": "A broader option. Supply and building-energy planning hire this system-planning apprenticeship. Fachplaner*in Versorgungstechnik sits on this planner. Building-services planning is the separate TGA link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.technischer-systemplaner",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader option. Technical documentation hires this system-planning apprenticeship. Technische*r Redakteur*in and Spezialist*in für technische Dokumentation sit on this communicator. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.textil-und-modenaeher",
    "toId": "de-ausbildung-textil-und-modeschneider",
    "strength": 1,
    "reason": "A broader option. Garment cutting hires this garment-sewing apprenticeship. Schneider*in and Modeschneider*in sit on this cutter. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modenaeher",
    "toId": "de-ausbildung-aenderungsschneider",
    "strength": 1,
    "reason": "A broader option. Alterations hire this garment-sewing apprenticeship. Änderungsnäher*in sits on this tailor. The excluded alteration tailor is unused. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modenaeher",
    "toId": "de-ausbildung-massschneider",
    "strength": 1,
    "reason": "A broader option. Bespoke tailoring hires this garment-sewing apprenticeship. Herrenschneider*in and Damenschneider*in sit on this tailor. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modenaeher",
    "toId": "de-ausbildung-technischer-konfektionaer",
    "strength": 1,
    "reason": "A broader option. Sewing technical textiles hires this garment-sewing apprenticeship. Industrienäher*in (technisch) sits on this maker, so the industrial sewer is not a second link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modenaeher",
    "toId": "de-ausbildung-polsterer",
    "strength": 1,
    "reason": "A broader option. Upholstery hires this garment-sewing apprenticeship. Möbelpolsterer*in sits on this upholsterer. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modeschneider",
    "toId": "de-ausbildung-textil-und-modenaeher",
    "strength": 1,
    "reason": "A broader option. Garment sewing hires this tailoring apprenticeship. Näher*in and Textilnäher*in sit on this sewer. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modeschneider",
    "toId": "de-ausbildung-massschneider",
    "strength": 1,
    "reason": "A broader option. Bespoke tailoring hires this tailoring apprenticeship. Herrenschneider*in and Damenschneider*in sit on this tailor. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modeschneider",
    "toId": "de-ausbildung-aenderungsschneider",
    "strength": 1,
    "reason": "A broader option. Alterations hire this tailoring apprenticeship. Änderungsnäher*in sits on this tailor. The excluded alteration tailor is unused. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modeschneider",
    "toId": "de-ausbildung-technischer-konfektionaer",
    "strength": 1,
    "reason": "A broader option. Sewing technical textiles hires this tailoring apprenticeship. Industrienäher*in (technisch) sits on this maker, so the industrial sewer is not a second link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.textil-und-modeschneider",
    "toId": "http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20",
    "strength": 1,
    "reason": "A broader option. Pattern making hires this tailoring apprenticeship. Musterer*in für Bekleidung and CAD-Musterer*in für Bekleidung sit on this technician. Shoe pattern making also sits here. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.textil-und-modeschneider",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "strength": 1,
    "reason": "A broader option. Clothing product development hires this tailoring apprenticeship. Textil- und Bekleidungsproduktentwickler*in and Bekleidungsproduktdesigner*in sit on this designer. The clothing-development manager is excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.tierpfleger",
    "toId": "de-ausbildung-tiermedizinische-fachangestellte",
    "strength": 1,
    "reason": "A broader option. Clinic work hires this animal-care apprenticeship. Tierarzthelfer*in and Veterinärfachangestellte*r sit on this assistant. No clinic animal keeper is stored separately. The research and clinic specialization stays with this occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-abwasserbewirtschaftung",
    "toId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "strength": 1,
    "reason": "A broader option. Sewer-network service hires this wastewater apprenticeship. Rohrnetztechniker*in sits on this technologist. No sewer-operations clerk is stored under that name. Sewer inspection sits only on the excluded wastewater technician. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "strength": 1,
    "reason": "A broader option. A recycling yard hires this waste apprenticeship. Hofmitarbeiter*in, Recyclingmitarbeiter*in, and Sortierer*in sit on this worker, so sorting recyclables is not a second link. Vehicle recycling also sits here. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-anlagenmechaniker",
    "strength": 1,
    "reason": "A broader option. Building industrial pipework hires this pipe-network apprenticeship. Rohrleitungsbauer*in sits on this plant mechanic. Sewer construction is the separate infrastructure link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-kanalbauer",
    "strength": 1,
    "reason": "A broader option. Building sewer pipelines hires this pipe-network apprenticeship. Rohrleitungsbauer*in (Abwasser) and Kanalbauarbeiter*in sit on this builder. Industrial pipework is the separate plant-mechanic link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-cleanup2026-industriereiniger",
    "strength": 1,
    "reason": "A broader option. Industrial cleaning hires this pipe-network apprenticeship. Anlagenreiniger*in and Fachkraft für Industriereinigung sit on this cleaner. Sewer cleaning sits only on the excluded wastewater technician. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "strength": 1,
    "reason": "A broader option. Industrial maintenance hires this pipe-network apprenticeship. Techniker*in für Instandhaltung and Wartungstechniker*in sit on this technician. Railway maintenance is a different record. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.umwelttechnologe-wasserversorgung",
    "toId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "strength": 1,
    "reason": "A broader option. Pipe-network work hires this water-supply apprenticeship. Rohrnetztechniker*in sits on this technologist. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-wasserversorgung",
    "toId": "http://data.europa.eu/esco/occupation/28742973-c452-4996-b070-440e437306dc",
    "strength": 1,
    "reason": "A broader option. Drinking-water quality control hires this water-supply apprenticeship. Spezialist*in für Trinkwasserqualität and Techniker*in für Wasserqualität sit on this analyst. Groundwater monitoring is already stored and is a different record. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.umwelttechnologe-wasserversorgung",
    "toId": "de-ausbildung-fachkraft-wasserwirtschaft",
    "strength": 1,
    "reason": "A broader option. Technical water management hires this water-supply apprenticeship. Wassertechniker*in and Wasserwirtschaftsfachkraft sit on this specialist. Water-resource planning is the separate planner link. The hydraulic engineer also carries this title and is a different occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.umwelttechnologe-wasserversorgung",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "A broader option. Water-resource planning hires this water-supply apprenticeship. Fachkraft für Wasserwirtschaft and Wasserwirtschaftsplaner*in sit on this planner. Technical water management is the separate specialist link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-aufbereitungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Processing raw materials hires this minerals apprenticeship. Aufbereitungstechniker*in sits on this mechanic. Rohstoffaufbereiter*in also sits on this minerals occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production plant hires this minerals apprenticeship. Anlagenführer*in and Produktionsmaschinenführer*in sit on this operator, so the building-materials plant operator is not a second link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-baustoffpruefer",
    "strength": 1,
    "reason": "A broader option. Testing building materials hires this minerals apprenticeship. Baumaterialprüfer*in and Werkstoffprüfer*in Baustoffe sit on this tester. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-betonfertigteilbauer",
    "strength": 1,
    "reason": "A broader option. Making precast concrete hires this minerals apprenticeship. Betonfertigteiltechniker*in sits on this maker. Betonfertigteilhersteller*in also sits on Werksteinhersteller*in, so cast stone is not a second link. The site concrete worker builds structures and is a different occupation. The concrete-plant operator is excluded. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-naturwerksteinmechaniker",
    "strength": 1,
    "reason": "A broader option. Working natural stone hires this minerals apprenticeship. Natursteinbearbeiter*in sits on this stone worker. Bulk raw-material processing stays with Aufbereitungsmechaniker*in, the processing link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.vermessungstechniker",
    "toId": "de-ausbildung-geomatiker",
    "strength": 1,
    "reason": "A broader option. Geomatics and geodata hire this surveying apprenticeship. Geodatenfachkraft and Kartograf*in (technisch) sit on this specialist, so geodata work is not a second link. Geomatiker*in (technisch) already sits on this surveying occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.vermessungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. Geographic information systems hire this surveying apprenticeship. Fachkraft für Geoinformationssysteme and GIS-Techniker*in sit on this specialist, so the GIS employee is not a second link. GIS-Datenspezialist*in also sits here. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.vermessungstechniker",
    "toId": "de-cleanup2026-kartograf",
    "strength": 1,
    "reason": "A broader option. Making maps hires this surveying apprenticeship. Digitalkartograf*in and Kartenredakteur*in sit on this cartographer. Kartograf*in (technisch) sits on Geomatiker*in, the geomatics link. The other cartographer record is excluded. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.verwaltungsfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b",
    "strength": 1,
    "reason": "A broader option. Municipal order enforcement hires this public-administration apprenticeship. Verkehrsüberwacher*in and Parkaufsicht*in sit on this officer. Ordnungsamt is not stored as its own title. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.verwaltungsfachangestellter",
    "toId": "de-ausbildung-sozialversicherungsfachangestellter",
    "strength": 1,
    "reason": "A broader option. Social-insurance administration hires this public-administration apprenticeship. Sozialversicherungsfachkraft sits on this clerk. No municipal social-welfare clerk is stored under that name. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.verwaltungsfachangestellter",
    "toId": "de-ausbildung-steuerfachangestellter",
    "strength": 1,
    "reason": "A broader option. Tax administration hires this public-administration apprenticeship. Steuerfachkraft and Steuerassistenz sit on this clerk. The public-finance title itself sits on the excluded accounting clerk. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e",
    "strength": 1,
    "reason": "A broader option. Preventive fire protection hires this plant-fire apprenticeship. Beauftragte*r für Brandverhütung sits on this officer. Fire-protection engineering is the separate engineering link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    "strength": 1,
    "reason": "A broader option. Fire-protection engineering hires this plant-fire apprenticeship. Fachkraft für Brandverhütung und -schutztechnik and Techniker*in für Brandschutz sit on this engineer. The fire-protection officer is the separate officer link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.werkfeuerwehrmann",
    "toId": "de-cleanup2026-rettungssanitaeter",
    "strength": 1,
    "reason": "A broader option. The rescue service hires this plant-fire apprenticeship. Rettungsdienstmitarbeiter*in and Rettungsdienstfachkraft sit on this rescuer. Emergency paramedic work is the separate qualification. The catalog role is seniority 2."
  },
  {
    "fromId": "appr.werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e",
    "strength": 1,
    "reason": "A broader option. Emergency paramedic work hires this plant-fire apprenticeship. Rettungsdienst-Notfallsanitäter*in and Notfallmedizinische*r Techniker*in sit on this paramedic. Rescue-service work is the separate rescuer link. The catalog role is seniority 3."
  },
  {
    "fromId": "appr.werkzeugmechaniker",
    "toId": "de-ausbildung-praezisionswerkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision-tool making hires this toolmaking apprenticeship. Werkzeugmacher*in sits on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.werkzeugmechaniker",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this toolmaking apprenticeship. Feinmechaniker*in and Präzisionsmechaniker*in sit on this mechanic. Feinwerkmechaniker*in (Werkzeugtechnik) already sits on this occupation. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.werkzeugmechaniker",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial maintenance and machine building hire this toolmaking apprenticeship. Betriebsmechaniker*in sits on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.werkzeugmechaniker",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "strength": 1,
    "reason": "A broader option. Turning and milling hire this toolmaking apprenticeship. Dreh- und Frästechniker*in sits on this machinist. CNC-Fachkraft also sits here and is already stored from this toolmaking apprenticeship. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zerspanungsmechaniker",
    "toId": "de-ausbildung-industriemechaniker",
    "strength": 1,
    "reason": "A broader option. Industrial maintenance and machine building hire this machining apprenticeship. Betriebsmechaniker*in sits on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zerspanungsmechaniker",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Toolmaking hires this machining apprenticeship. Werkzeugbauer*in sits on this toolmaker. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zerspanungsmechaniker",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision mechanics hire this machining apprenticeship. Feinmechaniker*in and Präzisionsmechaniker*in sit on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zerspanungsmechaniker",
    "toId": "de-ausbildung-praezisionswerkzeugmechaniker",
    "strength": 1,
    "reason": "A broader option. Precision-tool making hires this machining apprenticeship. Werkzeugmacher*in sits on this mechanic. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zerspanungsmechaniker",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "strength": 1,
    "reason": "A broader option. Operating production plant hires this machining apprenticeship. Anlagenführer*in and Produktionsmaschinenführer*in sit on this operator. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zupfinstrumentenmacher",
    "toId": "de-ausbildung-geigenbauer",
    "strength": 1,
    "reason": "A broader option. Making bowed instruments hires this plucked-instrument apprenticeship. Geigenmacher*in and Streichinstrumentenbauer*in sit on this maker. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zupfinstrumentenmacher",
    "toId": "de-ausbildung-orgelbauer",
    "strength": 1,
    "reason": "A broader option. Organ building hires this plucked-instrument apprenticeship. Orgelmechaniker*in and Pfeifenorgelbauer*in sit on this builder. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zupfinstrumentenmacher",
    "toId": "de-ausbildung-klavier-cembalobauer",
    "strength": 1,
    "reason": "A broader option. Piano and harpsichord building hire this plucked-instrument apprenticeship. Klavierbauer*in and Cembalobauer*in sit on this builder. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  },
  {
    "fromId": "appr.zupfinstrumentenmacher",
    "toId": "de-ausbildung-tischler",
    "strength": 1,
    "reason": "A broader option. Joinery hires this plucked-instrument apprenticeship. Schreiner*in and Möbeltischler*in sit on this joiner, so the carpenter is not a second link. That apprenticeship keeps this occupation as its own training role. The catalog role is seniority 0."
  }
];

function apprenticeshipBroaderRoleLinks() {
  const seen = new Set();
  return LINKS.map((link) => {
    const key = `${link.fromId}|${link.toId}`;
    if (seen.has(key)) throw new Error(`Duplicate apprenticeship broader role link: ${key}`);
    seen.add(key);
    if (link.strength !== 1) throw new Error(`${key}: broader links are strength 1`);
    if (!link.fromId.startsWith('appr.')) throw new Error(`${key}: fromId must be an apprenticeship`);
    const ownTrainingOccupation = `de-ausbildung-${link.fromId.slice('appr.'.length)}`;
    if (link.toId === ownTrainingOccupation) {
      throw new Error(`${key}: the training occupation is stored separately`);
    }
    if (!link.reason || link.reason.length > 500) throw new Error(`${key}: reason is missing or too long`);
    return {
      fromType: 'apprenticeship',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: 'leads_to',
      directed: true,
      source: 'manual',
      strength: link.strength,
      reason: link.reason,
    };
  });
}

function generatedApprenticeshipBroaderRoleFilter() {
  return {
    fromType: 'apprenticeship',
    toType: 'role',
    relationType: 'leads_to',
    source: 'manual',
    fromId: { $in: [...new Set(LINKS.map((link) => link.fromId))] },
  };
}

module.exports = {
  apprenticeshipBroaderRoleLinks,
  generatedApprenticeshipBroaderRoleFilter,
};
