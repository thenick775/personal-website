export interface Skill {
  label: string;
  shortLabel?: string;
  href: string;
  icon: string;
}

export const skills: Skill[] = [
  { label: "Golang", href: "https://go.dev/", icon: "./skills/golang.svg" },
  { label: "Java", href: "https://www.java.com/", icon: "./skills/java.svg" },
  {
    label: "TypeScript",
    href: "https://www.typescriptlang.org/",
    icon: "./skills/typescript.svg",
  },
  {
    label: "Kotlin",
    href: "https://kotlinlang.org/",
    icon: "./skills/kotlin.svg",
  },
  {
    label: "Scala",
    href: "https://www.scala-lang.org/",
    icon: "./skills/scala.svg",
  },
  {
    label: "Elixir",
    href: "https://elixir-lang.org/",
    icon: "./skills/elixir.svg",
  },
  { label: "React", href: "https://react.dev/", icon: "./skills/react.svg" },
  {
    label: "C (programming language)",
    shortLabel: "C",
    href: "https://www.c-language.org/",
    icon: "./skills/c.svg",
  },
  {
    label: "PostgreSQL",
    href: "https://www.postgresql.org",
    icon: "./skills/postgresql.svg",
  },
  {
    label: "Docker",
    href: "https://www.docker.com/why-docker",
    icon: "./skills/docker.svg",
  },
  {
    label: "Kubernetes",
    href: "https://kubernetes.io/",
    icon: "./skills/kubernetes.svg",
  },
  { label: "Nginx", href: "https://nginx.org/", icon: "./skills/nginx.svg" },
  { label: "MySQL", href: "https://www.mysql.com", icon: "./skills/mysql.svg" },
  {
    label: "Python",
    href: "https://www.python.org",
    icon: "./skills/python.svg",
  },
  {
    label: "Bash",
    href: "https://www.gnu.org/software/bash/manual/bash.html#What-is-Bash_003f",
    icon: "./skills/bash.svg",
  },
  {
    label: "Objective-C",
    href: "https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/Introduction/Introduction.html",
    icon: "./skills/objc.svg",
  },
  {
    label: "Apache Airflow",
    href: "https://airflow.apache.org",
    icon: "./skills/airflow.svg",
  },
  {
    label: "Amazon Web Services",
    shortLabel: "AWS",
    href: "https://aws.amazon.com",
    icon: "./skills/aws.svg",
  },
  { label: "D3", href: "https://d3js.org", icon: "./skills/d3.svg" },
  {
    label: "Django",
    href: "https://www.djangoproject.com",
    icon: "./skills/django.png",
  },
  {
    label: "COBOL",
    href: "https://www.ibm.com/think/topics/cobol",
    icon: "./skills/cobol.png",
  },
];
