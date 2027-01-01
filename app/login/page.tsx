"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/contexts/AuthContext";
import { getSafeRedirectPath } from "@/lib/login-callback";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Form } from "@/app/components/ui/form";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const justRegistered = searchParams.get("registered") === "1";
  const returnTo = getSafeRedirectPath(searchParams.get("callbackUrl"));

  useEffect(() => {
    if (!user) return;
    if (returnTo) {
      router.replace(returnTo);
      return;
    }
    if (user.isAdmin) {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/");
    }
  }, [user, router, returnTo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      // Redirect will be handled by useEffect
    } else {
      setError(result.error || "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-1 flex-col justify-center bg-gray-50 px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-36">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Sign in to PINUS Online
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Or{" "}
          <Link
            href={
              returnTo
                ? `/register?callbackUrl=${encodeURIComponent(returnTo)}`
                : "/register"
            }
            className="font-medium text-blue-main hover:text-blue-main/90"
          >
            create a new account
          </Link>
        </p>
      </div>

      <div className="mx-auto mt-8 w-full max-w-md">
        <Card className="w-full max-w-md border border-gray-200/80 bg-white p-2 pb-4 shadow-md">
          <CardHeader>
            <CardTitle>Login</CardTitle>
          </CardHeader>
          <CardContent>
            <Form onSubmit={handleSubmit}>
              {justRegistered && !error && (
                <div className="rounded-md bg-green-50 p-4 mb-4">
                  <p className="text-sm text-green-800">
                    Registration successful. Sign in with your NUS email and
                    password.
                  </p>
                </div>
              )}
              {error && (
                <div className="rounded-md bg-red-50 p-4">
                  <div className="text-sm text-red-700">{error}</div>
                </div>
              )}

              <Input
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
              />

              <Button
                type="submit"
                disabled={loading}
                className="w-full"
                variant="blue"
                size="lg"
              >
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col items-center justify-center bg-gray-50 px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-36">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-main" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
