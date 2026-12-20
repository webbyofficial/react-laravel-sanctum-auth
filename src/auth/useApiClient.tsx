import { useAuth } from "./AuthContext";

export default function useApiClient() {
  return useAuth().apiClient;
}
