"use client"

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Loader2, Lock, Sparkles } from "lucide-react"
import { authService, type AuthUser } from "@/lib/auth-service"
import Image from "next/image"
import { useTheme } from "next-themes"

interface LoginFormProps {
  onLogin: (user: AuthUser) => void
  onError: (error: string) => void
}

export function LoginForm({ onLogin, onError }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [mounted, setMounted] = useState(false)
  const { theme, systemTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentTheme = theme === 'system' ? systemTheme : theme

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const { user, error: authError } = await authService.signIn(email, password)
      
      if (authError) {
        setError(authError)
        onError(authError)
      } else if (user) {
        onLogin(user)
      } else {
        setError('Login failed. Please try again.')
        onError('Login failed. Please try again.')
      }
    } catch (err) {
      const errorMessage = 'An unexpected error occurred. Please try again.'
      setError(errorMessage)
      onError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-background via-background to-muted/20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/6 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/6 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-accent/3 rounded-full blur-xl animate-pulse delay-500" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Left side - Branding */}
          <div className="hidden lg:flex flex-col justify-center space-y-8">
            <div className="space-y-6">
              {mounted && (
                <div className="flex items-center space-x-4">
                  {currentTheme === 'dark' ? (
                    <Image
                      src="/logo-dark.png"
                      alt="Allegra Journeys"
                      width={200}
                      height={66}
                      className="h-12 w-auto"
                    />
                  ) : (
                    <Image
                      src="/logo-light.png"
                      alt="Allegra Journeys"
                      width={200}
                      height={66}
                      className="h-12 w-auto"
                    />
                  )}
                </div>
              )}
              
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl font-playfair font-bold text-foreground leading-tight">
                  Welcome to the
                  <span className="block text-accent">Admin Portal</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                  Access your administrative dashboard to manage content, testimonials, and guide spiritual journeys.
                </p>
              </div>
              
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Sparkles className="w-4 h-4 text-accent" />
                <span>Secure • Private • Sacred</span>
              </div>
            </div>
          </div>

          {/* Right side - Login Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <Card className="border-0 shadow-2xl bg-card/80 backdrop-blur-md">
              <CardHeader className="space-y-3 pb-8">
                <div className="flex lg:hidden items-center justify-center mb-4">
                  {mounted && (
                    <>
                      {currentTheme === 'dark' ? (
                        <Image
                          src="/logo-dark.png"
                          alt="Allegra Journeys"
                          width={160}
                          height={53}
                          className="h-10 w-auto"
                        />
                      ) : (
                        <Image
                          src="/logo-light.png"
                          alt="Allegra Journeys"
                          width={160}
                          height={53}
                          className="h-10 w-auto"
                        />
                      )}
                    </>
                  )}
                </div>
                
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Lock className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-2xl font-playfair text-foreground">
                    Sign In
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Enter your credentials to continue
                  </CardDescription>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isLoading}
                      className="h-11 border-border/60 bg-background/50 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-200"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-foreground">
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={isLoading}
                        className="h-11 pr-10 border-border/60 bg-background/50 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-200"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent text-muted-foreground hover:text-accent transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {error && (
                    <Alert variant="destructive" className="border-destructive/20 bg-destructive/5">
                      <AlertDescription className="text-sm">{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-4 w-4" />
                        Sign In
                      </>
                    )}
                  </Button>
                </form>

                <div className="text-center pt-4 border-t border-border/50">
                  <p className="text-xs text-muted-foreground">
                    Protected by advanced security protocols
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
