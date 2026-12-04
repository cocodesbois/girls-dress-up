/**
 * Declares the Girls Dress Up catalog and its startup and Reset defaults.
 * The starter uses a portrait document with an empty wardrobe.
 * @module data/project
 */

import catalog from "./sprite-catalog";
import projectConfig from "./project-config.json";
import type { ProjectData } from "../types";

const projectData: ProjectData = {
  catalog,
  defaults: projectConfig.defaults,
  composition: projectConfig.composition as ProjectData["composition"],
};

export default projectData;
