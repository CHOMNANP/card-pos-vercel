// import { useAuthStore } from "~/store/auth";
// import { useAppStore } from "~/store/common";
// import { ApiSignature } from "~/lib/system/api-signature/base";
// import dayjs from "dayjs";

// export const useSignature = () => {
//   const getValuationAdminSignature = (reqTime?: string) => {
//     const { timeDiff } = useAppStore();

//     const config = useRuntimeConfig().public;

//     const signatureModel = new ApiSignature({
//       privateKey: config.valuationAdminApiSignaturePrivateKey,
//     });

//     if (!reqTime) {
//       reqTime = dayjs().toISOString();
//     }

//     if (timeDiff) {
//       reqTime = dayjs().add(timeDiff, "second").toISOString();
//     }

//     const team = useAuthStore().profile?.team;
//     const user = useAuthStore().profile?.staff;
//     const message = `${user?.id}-${team?.id}-${dayjs(reqTime).toISOString()}`;

//     return {
//       signature: signatureModel.sign(message),
//       reqTime,
//     };
//   };

//   return {
//     getValuationAdminSignature,
//   };
// };
