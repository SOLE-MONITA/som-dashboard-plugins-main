export enum API_USER_STATUS_RUN_AS {
  UNABLE_TO_CHECK = -1 /* Initial value or could not check the user can
  use the run_as */,
  ALL_DISABLED = 0, // Som HOST and USER API user configured with run_as=false or undefined
  USER_NOT_ALLOWED = 1, // Som HOST API user configured with run_as=true in configuration but it has not run_as in Som API
  HOST_DISABLED = 2, // Som HOST API user configured with run_as=false in configuration but it has run_as in Som API
  ENABLED = 3, // Som API user configured with run_as=true and allow run_as
}
