import { describe, it, expect, vi } from 'vitest';
import {
  checkSpecificItem,
  rearrangeImprovedEdges,
  generateDescription,
  prependToDescription,
  checkEquipedStatus,
  checkforItem,
  buildItemObject,
} from '../../src/dataBuilders/itemBuilderHelpers';
import { ItemType } from '../../src/types/enums';

vi.mock('../../src/utils/foundryActions', () => ({
  getModuleSettings: vi.fn(() => 'Two Hands'),
  getItemFromCompendium: vi.fn(async (name, type) => ({
    name,
    type,
    system: { description: 'desc', notes: 'notes' },
    effects: ['effect'],
    flags: { flag: true },
  })),
}));

vi.mock('../../src/utils/textUtils', () => ({
  specialAbilitiesLink: (name: string) => `link:${name}`,
}));

describe('itemBuilderHelpers', () => {
  it('checkSpecificItem returns match or original', () => {
    expect(checkSpecificItem('Armor')).toBe('Armor');
    expect(checkSpecificItem('Random')).toBe('Random');
  });

  it('rearrangeImprovedEdges rearranges edge names', () => {
    expect(rearrangeImprovedEdges('Edge (Imp)')).toMatch(/Improved/);
    expect(rearrangeImprovedEdges('Normal Edge')).toBe('Normal Edge');
  });

  it('generateDescription returns correct string', () => {
    expect(
      generateDescription('desc', {
        name: 'Test',
        system: { description: 'sysdesc' },
      }),
    ).toMatch('desc');
    expect(
      generateDescription(
        'desc',
        { name: 'Test', system: { description: 'sysdesc' } },
        true,
      ),
    ).toMatch('link:Test');
  });

  it('generateDescription places imported text inside a module wrapper div', () => {
    expect(
      generateDescription('Bite: Str+d6.', {
        name: 'Bite',
        system: { description: '<div class="pf-core">Official</div>' },
      }),
    ).toBe('<div class="pf-core">Bite: Str+d6.<hr>Official</div>');
  });

  describe('prependToDescription', () => {
    it('separates texts with <hr> when there is no wrapper', () => {
      expect(prependToDescription('Imported', '<p>Official</p>')).toBe(
        'Imported<hr><p>Official</p>',
      );
    });

    it('inserts after an opening module wrapper div', () => {
      expect(
        prependToDescription('Imported', '<div class="pf-core">Official</div>'),
      ).toBe('<div class="pf-core">Imported<hr>Official</div>');
    });

    it('handles leading whitespace and extra classes or attributes', () => {
      expect(
        prependToDescription(
          'Imported',
          '\n  <div class="rules pf-core" id="x">\nOfficial\n</div>',
        ),
      ).toBe(
        '\n  <div class="rules pf-core" id="x">Imported<hr>\nOfficial\n</div>',
      );
    });

    it('ignores divs that are not at the start or have no hyphenated class', () => {
      expect(
        prependToDescription(
          'Imported',
          '<p>a</p><div class="pf-core">b</div>',
        ),
      ).toBe('Imported<hr><p>a</p><div class="pf-core">b</div>');
      expect(
        prependToDescription('Imported', '<div class="plain">b</div>'),
      ).toBe('Imported<hr><div class="plain">b</div>');
    });
  });

  it('checkEquipedStatus returns correct status', () => {
    expect(checkEquipedStatus({ description: 'Two Hands', notes: '' })).toBe(5);
    expect(checkEquipedStatus({ description: '', notes: '' })).toBe(4);
  });

  it('buildItemObject does not copy the compendium _id', () => {
    const item = buildItemObject({
      item: { _id: 'abc123', name: 'Vow', system: {} },
      type: ItemType.HINDRANCE,
      name: 'Vow',
      img: 'img.svg',
      system: {},
    });
    expect(item).not.toHaveProperty('_id');
  });

  it('buildItemObject merges fields correctly', () => {
    const item = buildItemObject({
      item: {
        name: 'Sword',
        system: { description: 'desc' },
        effects: ['fx'],
        flags: { flag: true },
      },
      type: ItemType.WEAPON,
      name: 'Sword',
      img: 'img.svg',
      system: { extra: 1 },
    });
    expect(item.type).toBe('weapon');
    expect(item.name).toBe('Sword');
    expect(item.img).toBe('img.svg');
    expect(item.system.extra).toBe(1);
    expect(item.effects).toContain('fx');
    expect(item.flags.flag).toBe(true);
  });

  it('checkforItem returns item from compendium', async () => {
    const item = await checkforItem('Sword', ItemType.WEAPON);
    expect(item.name).toBe('Sword');
    expect(item.type).toBe('weapon');
  });
});
