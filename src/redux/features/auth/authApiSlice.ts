import { apiSlice } from "../../api/apiSlice";


interface GenerateHeroImagePayload {
  queryParams: {
    aspect_ratio: string;
    isolation: string;
    image_type: string;
    image_style: string;
    number_of_images: number;
    photorealism: string;
    color_palette: boolean;
    lighting: boolean;
    composition: boolean;
    perspective_and_angle: boolean;
    facial_expressions_and_body_language: boolean;
    textures_and_patterns: boolean;
    symbolism: boolean;
    contrast_and_saturation: boolean;
    context_and_setting: boolean;
    narrative_elements: boolean;
  };
  bodyData: FormData;
}


interface ImageGenerationResponse {
  model_id?: string;
  status?: string;
  image_urls?: string[];
  image_s3_keys?: string[];
  source_image_url?: string;
  source_image_s3_key?: string;
  prompt_used?: string;
}

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // --- Auth Endpoints ---
    registerUser: builder.mutation<unknown, Record<string, unknown>>({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,       
      }),
    }),

    loginUser: builder.mutation<unknown, Record<string, unknown>>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),

    logoutUser: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),

    // --- Hero Image Endpoint ---
    generateHeroImage: builder.mutation<ImageGenerationResponse, GenerateHeroImagePayload>({
      query: ({ queryParams, bodyData }) => ({
        url: "/wrappers/hero-images/ai/generate-image",
        method: "POST",
        params: queryParams, 
        body: bodyData,
      }),
    }),
  }),
});


export const { 
  useRegisterUserMutation, 
  useLoginUserMutation, 
  useLogoutUserMutation,
  useGenerateHeroImageMutation
} = authApiSlice;