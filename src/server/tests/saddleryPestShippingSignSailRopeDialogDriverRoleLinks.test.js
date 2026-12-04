const {
  saddleryPestShippingSignSailRopeDialogDriverRoleLinks,
} = require('../../../scripts/lib/saddleryPestShippingSignSailRopeDialogDriverRoleLinks');

describe('Saddlery, pest, shipping, sign, sail, rope, dialog, and driver role links', () => {
  const links = saddleryPestShippingSignSailRopeDialogDriverRoleLinks();
  const saddler = 'de-ausbildung-sattler';
  const pest = 'de-ausbildung-schaedlingsbekaempfer';
  const shipping = 'de-ausbildung-schifffahrtskaufmann';
  const sign = 'de-ausbildung-schilder-und-lichtreklamehersteller';
  const sail = 'de-ausbildung-segelfertiger';
  const rope = 'de-ausbildung-seiler';
  const dialog = 'de-ausbildung-servicefachkraft-dialogmarketing';
  const driver = 'de-ausbildung-servicefahrer';
  const sources = new Set([saddler, pest, shipping, sign, sail, rope, dialog, driver]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 65 role links', () => {
    expect(links).toHaveLength(65);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (sources.has(link.fromId) || sources.has(link.toId))
      && link.reason.length > 0
      && link.reason.length <= 500
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(25);
    expect(adjacent).toHaveLength(39);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(dialog, 'de-ausbildung-kaufmann-frau-dialogmarketing')).toMatchObject({
      fromId: dialog,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(saddler, sail)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(saddler, 'de-ausbildung-polsterer')).toBeUndefined();
    expect(pair(sail, 'de-ausbildung-bootsbauer')).toBeUndefined();
    expect(pair(pest, 'de-ausbildung-gebaeudereiniger')).toMatchObject({
      fromId: pest,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(shipping, 'de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(sign, 'http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2')).toMatchObject({
      fromId: sign,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(rope, 'de-ausbildung-kunststoff-kautschuktechnologe')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(driver, 'de-ausbildung-berufskraftfahrer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
