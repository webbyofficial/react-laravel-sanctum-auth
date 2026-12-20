import axios from "axios";

export const XSRF_COOKIE = "XSRF-TOKEN";
export const XSRF_HEADER = "X-XSRF-TOKEN";

export const readXsrfCookie = (): string | null => {
  if (typeof document === "undefined") return null;
  const prefix = `${XSRF_COOKIE}=`;
  const match = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(prefix));
  return match ? decodeURIComponent(match.slice(prefix.length)) : null;
};

export const createApiClient = (baseURL?: string) =>
  axios.create({
    baseURL,
    withCredentials: true,
    withXSRFToken: true,
    xsrfCookieName: XSRF_COOKIE,
    xsrfHeaderName: XSRF_HEADER,
    headers: { Accept: "application/json" },
  });

export const fetchCsrfCookie = async (url: string) => {
  await axios.get(url, { withCredentials: true });
  return readXsrfCookie() ?? "";
};
