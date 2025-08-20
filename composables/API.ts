// import { useSignature } from "./singature";
// import dayjs from "dayjs";

export const useAPI = async () => {
  const { baseURL: baseUrl } = useRuntimeConfig().public;

  // Helpers

  // const _ = useLodash();
  // const { getValuationAdminSignature } = useSignature();

  // Store

  // const getAccessToken = async () => {
  //   // If User is Valid
  //   // if (currentUser) {
  //   //   // Check time diff
  //   //   // const expirationTime = dayjs(
  //   //   //   _.get(user.value, "stsTokenManager.expirationTime")
  //   //   // );
  //   //   const currentTime = dayjs();
  //   //   const timeDiff = expirationTime.diff(currentTime, "minute");
  //   //   if (timeDiff <= 15) {
  //   //     // Refresh Tokens
  //   //     await getIdToken(currentUser, true);
  //   //     // Get New Current User and Set It
  //   //     const newCurrentUser = await getCurrentUser();
  //   //     setUser(newCurrentUser);
  //   //   }
  //   // } else {
  //   //   // If user is invalid
  //   //   const auth = getAuth();
  //   //   logout();
  //   //   await signOut(auth);
  //   // }
  // };

  const getHeaders = () => {
    // const { reqTime, signature: valuationSignature } =
    //   getValuationAdminSignature();

    return {
      // Authorization: `Bearer ${accessToken}`,

      accept: "*/*",
      // "X-Req-Time": reqTime,
      // "X-Valuation-Admin-Signature": valuationSignature,
    };
  };

  const interceptors = {
    async onResponseError({ request, response, options }: any) {
      return {
        message: _get(response, "_data.message"),
      };
    },
    async onResponse({ request, response, options }: any) {
      // const refreshTokenTime = dayjs().toISOString();
      // localStorage.setItem("refreshTokenTime", refreshTokenTime);
    },
    async onRequest({ request, options }: any) {
      // console.log("[fetch request]");
      // await getAccessToken();

      // Set valid header here
      options.headers = getHeaders();
    },
    async onRequestError({ request, options, error }: any) {
      // console.log("[fetch request error]");
    },
  };

  return {
    get: (url: string, options: any = {}) => {
      console.log({ baseUrl });
      return $fetch(`${url}`, {
        method: "GET",
        headers: getHeaders(),
        ...options,

        ...interceptors,
        baseURL: baseUrl,
      });
    },
    post: (url: string, body: any = {}, options: any = {}) => {
      return $fetch(`${url}`, {
        method: "POST",
        body,
        headers: getHeaders(),
        ...options,
        baseURL: baseUrl,
        ...interceptors,
      });
    },
    put: (url: string, body: any = {}, options: any = {}) => {
      return $fetch(`${url}`, {
        method: "PUT",
        body,
        headers: getHeaders(),
        baseURL: baseUrl,
        ...options,
        ...interceptors,
      });
    },
    patch: (url: string, body: any = {}, options: any = {}) => {
      return $fetch(`${url}`, {
        method: "PATCH",
        body,
        headers: getHeaders(),
        ...options,
        baseURL: baseUrl,
        ...interceptors,
      });
    },
    delete: (url: string, body: any = {}, options: any = {}) => {
      return $fetch(`${url}`, {
        method: "DELETE",
        body,
        baseUrl: baseUrl,
        headers: getHeaders(),
        ...options,
        baseURL: baseUrl,
        ...interceptors,
      });
    },
  };
};
