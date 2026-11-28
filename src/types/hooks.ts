import type { SwadeActorToImport } from './importedActor';

declare module 'fvtt-types/configuration' {
  namespace Hooks {
    interface HookConfig {
      'npcImporter-preCreateActor': (actorData: SwadeActorToImport) => void;
      'npcImporter-ActorCreated': (actors: Actor.Implementation[]) => void;
    }
  }
}
