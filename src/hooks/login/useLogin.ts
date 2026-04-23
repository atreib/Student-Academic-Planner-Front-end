"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/src/context/AuthContext";
import { loginRequest } from "@/src/services/authService";
import { getStudentByUserId } from "@/src/services/studentService";

export function useLogin() {
  const { login } = useAuth();
  const queryClient = useQueryClient();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(email: string, password: string) {
    setLoading(true);
    setError(null);

    try {
      const auth = await loginRequest(email, password);
      login(auth);

      const student = await getStudentByUserId(auth.user.id);
      queryClient.setQueryData(["student", auth.user.id], student);

      router.push(student ? "/dashboard" : "/complete-profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao fazer login");
    } finally {
      setLoading(false);
    }
  }

  return { submit, error, loading };
}
