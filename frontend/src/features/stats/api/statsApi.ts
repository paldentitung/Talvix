import request from "../../../shared/services/api";

export const getPublicStats = async () => {
  return request("/stats/public", {}, false);
};
