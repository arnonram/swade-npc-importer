import type { thisModule } from '../global';

/** Values come from a form submit, so numbers may be stored as strings. */
export type TokenSettingsValue = {
  disposition: number | string;
  displayName: number | string;
  vision: boolean;
  visionRange: number | string;
  visionAngle: number | string;
};

type ModuleNamespace = typeof thisModule;

export type ModuleSettingKey =
  foundry.helpers.ClientSettings.KeyFor<ModuleNamespace>;

export type ModuleSettingValue<K extends ModuleSettingKey> =
  foundry.helpers.ClientSettings.SettingCreateData<ModuleNamespace, K>;

interface SwadeAdditionalStat {
  label: string;
  dtype: string;
  [key: string]: unknown;
}

declare module 'fvtt-types/configuration' {
  interface SettingConfig {
    'swade-npc-importer.tokenSettings': TokenSettingsValue;
    'swade-npc-importer.packageToUse': string[];
    'swade-npc-importer.compsToUse': string[];
    'swade-npc-importer.activeCompendiums': string[];
    'swade-npc-importer.parseLanguage': string;
    'swade-npc-importer.defaultActorType': string;
    'swade-npc-importer.defaultIsWildcard': boolean;
    'swade-npc-importer.numberOfBennies': number;
    'swade-npc-importer.additionalStats': string;
    'swade-npc-importer.bulletPointIcons': string;
    'swade-npc-importer.twoHandsNotaiton': string;
    'swade-npc-importer.allAsSpecialAbilities': boolean;
    'swade-npc-importer.modSpecialAbs': boolean;
    'swade-npc-importer.calculateIgnoreWounds': boolean;
    'swade-npc-importer.calculateAdditionalWounds': boolean;
    'swade-npc-importer.autoCalcToughness': boolean;
    'swade-npc-importer.autoCalcSize': boolean;
    'swade-npc-importer.lastSaveFolder': string;
    'swade-npc-importer.renderSheet': boolean;
    // Owned by the SWADE system; declared here for the values this module reads.
    'swade.settingFields': { actor: Record<string, SwadeAdditionalStat> };
    'swade.coreSkills': string;
  }

  interface RequiredModules {
    'swade-npc-importer': true;
  }
}
