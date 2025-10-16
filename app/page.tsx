import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            JLPT Learning Platform
          </h1>
          <p className="text-xl text-muted-foreground">
            Master Japanese with our comprehensive learning platform
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Vocabulary</CardTitle>
              <CardDescription>
                Learn essential JLPT vocabulary with flashcards and quizzes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Start Learning</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Grammar</CardTitle>
              <CardDescription>
                Master Japanese grammar patterns for all JLPT levels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Start Learning</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Practice Tests</CardTitle>
              <CardDescription>
                Take full-length practice tests to prepare for the exam
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Start Learning</Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome to Your Learning Journey</CardTitle>
            <CardDescription>
              This platform is built with modern technologies to provide the
              best learning experience
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-semibold">Features</h3>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Interactive flashcards</li>
                  <li>Progress tracking</li>
                  <li>Personalized study plans</li>
                  <li>Community features</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Technology Stack</h3>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Next.js 14 with App Router</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Prisma & PostgreSQL</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-2">
              <Button>Get Started</Button>
              <Button variant="outline">Learn More</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
