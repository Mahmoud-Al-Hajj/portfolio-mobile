import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Image } from "expo-image";
import { useRef } from "react";
import { Linking, ScrollView, TouchableOpacity, View } from "react-native";
import projects from "./projects";

import styles from "../styles/StyleSheet";

export default function HomeScreen() {
  const scrollRef = useRef<ScrollView | null>(null);

  return (
    <ScrollView ref={scrollRef} contentContainerStyle={{ paddingBottom: 40 }}>
      <ThemedView style={styles.page}>
        <ThemedView style={styles.heroBand} lightColor="#A1CEDC">
          <ThemedText type="title" style={styles.welcomeTitle}>
            Welcome to My Portfolio
          </ThemedText>
          <ThemedText style={styles.heroSubtitle}>
            Full-stack software engineer I build reliable APIs and delightful
            web & mobile apps.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <View style={styles.heroInline}>
            <Image
              source={require("@/assets/images/Mahmoud Al Hajj Image-modified.png")}
              style={styles.profileImageInline}
            />
            <View style={styles.heroTextInline}>
              <ThemedText type="title" style={styles.heroName}>
                Hi, I'm Mahmoud
              </ThemedText>
              <ThemedText style={styles.heroSubtitle}>
                Full-Stack Developer • NodeJS, React, NextJS, Laravel,
                ExpressJS, AWS, Docker
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="title">Socials</ThemedText>
          <ThemedView style={styles.socialsRow}>
            {[
              {
                label: "LinkedIn",
                url: "https://www.linkedin.com/in/mahmoud-al-hajj/",
                initials: "LI",
              },
              {
                label: "GitHub",
                url: "https://github.com/Mahmoud-Al-Hajj",
                initials: "GH",
              },
            ].map((s) => (
              <TouchableOpacity
                key={s.label}
                onPress={() => Linking.openURL(s.url)}
                accessibilityRole="link"
                accessibilityLabel={`Open ${s.label}`}
                style={styles.socialButton}
              >
                <ThemedText style={styles.socialInitials}>
                  {s.initials}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="title">Tech Stack</ThemedText>
          <ThemedView style={styles.techRow}>
            {[
              "Laravel",
              "React",
              "JavaScript",
              "Node.js",
              "Express",
              "AWS",
              "Java",
              "C#",
              "Git",
              "MySQL",
              "Postgres",
              "PHP",
              "Python",
              "HTML5",
              "CSS3",
              "Unity",
            ].map((tech) => (
              <ThemedView key={tech} style={styles.techBadge}>
                <ThemedText style={styles.techBadgeText}>{tech}</ThemedText>
              </ThemedView>
            ))}
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="title">Projects</ThemedText>
          <ThemedView style={styles.projectsList}>
            {[...projects]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((p, idx, arr) => (
                <ThemedView key={p.name} style={styles.projectItem}>
                  <ThemedText type="subtitle" style={styles.projectTitle}>
                    {p.name}
                  </ThemedText>
                  {"description" in p ? (
                    <ThemedText style={styles.projectDescription}>
                      {(p as any).description}
                    </ThemedText>
                  ) : null}

                  <ThemedView style={styles.projectMetaRow}>
                    <ThemedText style={styles.repoUrl}>
                      {p.url.replace("https://", "")}
                    </ThemedText>
                    <TouchableOpacity
                      onPress={() => Linking.openURL(p.url)}
                      accessibilityRole="link"
                      accessibilityLabel={`Open ${p.name} repository`}
                      style={styles.actionButton}
                    >
                      <ThemedText style={styles.actionButtonText}>
                        Open
                      </ThemedText>
                    </TouchableOpacity>
                  </ThemedView>

                  {idx < arr.length - 1 ? (
                    <ThemedView style={styles.divider} />
                  ) : null}
                </ThemedView>
              ))}
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="title">Contact Me</ThemedText>
          <ThemedView style={styles.ctaRow}>
            <TouchableOpacity
              style={styles.ctaPrimary}
              onPress={() => Linking.openURL("mailto:mah06.hajj@gmail.com")}
              accessibilityRole="button"
              accessibilityLabel="Email Mahmoud"
            >
              <ThemedText style={styles.ctaText}>Email Me</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.ctaSecondary}
              onPress={() =>
                Linking.openURL("https://www.linkedin.com/in/mahmoud-al-hajj/")
              }
              accessibilityRole="button"
              accessibilityLabel="Open LinkedIn"
            >
              <ThemedText style={styles.ctaTextSecondary}>LinkedIn</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}
