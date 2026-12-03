// @aliens-syndicate/utils: ready-made validators, masks, pipes and directives for Aliens. Each one is a Space file in
// resources/ (.validator, .mask, .pipe, .directive), written like the ones of a project. A project that installs this package
// and declares it in .config (dependencies: utils: @aliens-syndicate/utils) can use any of them by name, with no import.
// The build reads them from resourcesDirectory, checks them with the rest of the project and reports a problem with the
// same diagnostic codes as it would for the project's own files. This package depends on no other package.
import { fileURLToPath } from 'node:url';

export const resourcesDirectory = fileURLToPath(new URL('./resources/', import.meta.url));
