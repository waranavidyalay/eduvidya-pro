import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';

export default function App() {
  const features = [
    { id: '1', title: 'Live Sessions', icon: '📹', color: '#8B5CF6' },
    { id: '2', title: 'VidyaBot', icon: '🤖', color: '#10B981' },
    { id: '3', title: 'Courses', icon: '📚', color: '#F59E0B' },
    { id: '4', title: 'Tests', icon: '📝', color: '#EF4444' },
    { id: '5', title: 'Leaderboard', icon: '🏆', color: '#3B82F6' },
    { id: '6', title: 'Library', icon: '📖', color: '#EC4899' },
  ];

  const tutors = [
    { id: '1', name: 'Prof. Sharma', subject: 'Mathematics', rating: 4.9 },
    { id: '2', name: 'Dr. Patel', subject: 'Physics', rating: 4.8 },
    { id: '3', name: 'Ms. Deshmukh', subject: 'Chemistry', rating: 4.7 },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.username}>Student 👋</Text>
          </View>
          <TouchableOpacity style={styles.profileBtn}>
            <Text style={styles.profileIcon}>S</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchText}>🔍 Search courses, tutors...</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1250</Text>
            <Text style={styles.statLabel}>XP Points</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>Level 8</Text>
            <Text style={styles.statLabel}>Current</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.featureGrid}>
          {features.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.featureCard, { backgroundColor: item.color + '20' }]}>
              <Text style={styles.featureIcon}>{item.icon}</Text>
              <Text style={styles.featureTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Top Tutors</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tutorScroll}>
          {tutors.map((tutor) => (
            <View key={tutor.id} style={styles.tutorCard}>
              <View style={styles.tutorAvatar}>
                <Text style={styles.tutorInitial}>{tutor.name[0]}</Text>
              </View>
              <Text style={styles.tutorName}>{tutor.name}</Text>
              <Text style={styles.tutorSubject}>{tutor.subject}</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.rating}>⭐ {tutor.rating}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>JEE Mains Preparation</Text>
            <Text style={styles.bannerSubtitle}>Start your journey to IIT</Text>
            <TouchableOpacity style={styles.bannerBtn}>
              <Text style={styles.bannerBtnText}>Explore Now</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.bannerIcon}>🎯</Text>
        </View>

        <View style={styles.quickLinks}>
          <TouchableOpacity style={styles.linkBtn}>
            <Text style={styles.linkIcon}>📅</Text>
            <Text style={styles.linkText}>My Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkBtn}>
            <Text style={styles.linkIcon}>📊</Text>
            <Text style={styles.linkText}>Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkBtn}>
            <Text style={styles.linkIcon}>🏅</Text>
            <Text style={styles.linkText}>Achievements</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityIcon}>
            <Text>📝</Text>
          </View>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Completed Math Test</Text>
            <Text style={styles.activitySubtitle}>Score: 85% • 2 hours ago</Text>
          </View>
          <Text style={styles.activityXP}>+50 XP</Text>
        </View>
        <View style={styles.activityCard}>
          <View style={[styles.activityIcon, { backgroundColor: '#10B98120' }]}>
            <Text>🤖</Text>
          </View>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Asked 3 doubts to VidyaBot</Text>
            <Text style={styles.activitySubtitle}>Math • 5 hours ago</Text>
          </View>
          <Text style={styles.activityXP}>+30 XP</Text>
        </View>
        <View style={styles.activityCard}>
          <View style={[styles.activityIcon, { backgroundColor: '#F59E0B20' }]}>
            <Text>📚</Text>
          </View>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Completed Physics Chapter</Text>
            <Text style={styles.activitySubtitle}>1 day ago</Text>
          </View>
          <Text style={styles.activityXP}>+100 XP</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  greeting: {
    color: '#94A3B8',
    fontSize: 14,
  },
  username: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  searchBox: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  searchText: {
    color: '#64748B',
    fontSize: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 8,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  featureCard: {
    width: '31%',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  featureTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  tutorScroll: {
    marginBottom: 24,
  },
  tutorCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    width: 140,
    alignItems: 'center',
  },
  tutorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  tutorInitial: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  tutorName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  tutorSubject: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
  },
  rating: {
    color: '#FBBF24',
    fontSize: 14,
  },
  banner: {
    backgroundColor: '#8B5CF6',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bannerSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 12,
  },
  bannerBtn: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  bannerBtnText: {
    color: '#8B5CF6',
    fontWeight: '600',
  },
  bannerIcon: {
    fontSize: 50,
  },
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  linkBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  linkIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  linkText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#8B5CF620',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  activitySubtitle: {
    color: '#64748B',
    fontSize: 12,
  },
  activityXP: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: 'bold',
  },
});