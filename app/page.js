'use client'
import styles from './page.module.css'

const menuItems = [
  // Row 1
  {
    id: 1,
    label: 'ตารางเรียน',
    color: '#1e8adb',
    gradFrom: '#1565C0',
    gradTo: '#42A5F5',
    emoji: '🎓',
    href: '#',
  },
  {
    id: 2,
    label: 'ตารางสอนครู',
    color: '#9c27b0',
    gradFrom: '#6A1B9A',
    gradTo: '#CE93D8',
    emoji: '👩‍🏫',
    href: '#',
  },
  {
    id: 3,
    label: 'ตารางสอบ',
    color: '#e91e63',
    gradFrom: '#880E4F',
    gradTo: '#F48FB1',
    emoji: '📝',
    href: '#',
  },
  {
    id: 4,
    label: 'KC Music',
    color: '#607d8b',
    gradFrom: '#37474F',
    gradTo: '#90A4AE',
    emoji: '🎵',
    href: '#',
  },
  {
    id: 5,
    label: 'Portfolio',
    color: '#e91e63',
    gradFrom: '#c2185b',
    gradTo: '#f48fb1',
    emoji: '📁',
    href: '#',
  },
  {
    id: 6,
    label: 'คำนวณเกรด',
    color: '#f9a825',
    gradFrom: '#e65100',
    gradTo: '#ffcc02',
    emoji: '🧮',
    href: 'https://calgrade.sadaokc.com',
  },
  {
    id: 7,
    label: 'KC LearnUp',
    color: '#7b1fa2',
    gradFrom: '#4a148c',
    gradTo: '#ab47bc',
    emoji: '📚',
    href: '#',
  },
  {
    id: 8,
    label: 'รายชื่อนักเรียน',
    color: '#f57f17',
    gradFrom: '#e65100',
    gradTo: '#ffb300',
    emoji: '📋',
    href: '#',
  },
  // Row 2
  {
    id: 9,
    label: 'คู่มือนักเรียน',
    color: '#c62828',
    gradFrom: '#b71c1c',
    gradTo: '#ef9a9a',
    emoji: '📕',
    href: '#',
  },
  {
    id: 10,
    label: 'แจ้งข่าวสาร',
    color: '#e64a19',
    gradFrom: '#bf360c',
    gradTo: '#ff8a65',
    emoji: '📢',
    href: '#',
  },
  {
    id: 11,
    label: 'ห้องสมุดออนไลน์',
    color: '#4e342e',
    gradFrom: '#3e2723',
    gradTo: '#8d6e63',
    emoji: '📖',
    href: '#',
  },
  {
    id: 12,
    label: 'งานทะเบียน',
    color: '#2e7d32',
    gradFrom: '#1b5e20',
    gradTo: '#66bb6a',
    emoji: '🗂️',
    href: '#',
  },
  {
    id: 13,
    label: 'ดูเกรดม้ัยม',
    color: '#0288d1',
    gradFrom: '#01579b',
    gradTo: '#4fc3f7',
    emoji: '🧠',
    href: 'https://myscores.sadaokc.com',
  },
  {
    id: 14,
    label: 'ภาพกิจกรรม',
    color: '#424242',
    gradFrom: '#212121',
    gradTo: '#757575',
    emoji: '📸',
    href: '#',
  },
  {
    id: 15,
    label: 'วารสารโรงเรียน',
    color: '#6a1b9a',
    gradFrom: '#4a148c',
    gradTo: '#9575cd',
    emoji: '📰',
    href: '#',
  },
  {
    id: 16,
    label: 'ดูเกรดปวช.',
    color: '#00838f',
    gradFrom: '#006064',
    gradTo: '#4dd0e1',
    emoji: '🔍',
    href: '#',
  },
  // Row 3
  {
    id: 17,
    label: 'เพจโรงเรียน',
    color: '#f9a825',
    gradFrom: '#f57f17',
    gradTo: '#ffe57f',
    emoji: '🏫',
    href: '#',
  },
  {
    id: 18,
    label: 'IDEA BOX',
    color: '#1976d2',
    gradFrom: '#0d47a1',
    gradTo: '#64b5f6',
    emoji: '💡',
    href: '#',
  },
  {
    id: 19,
    label: 'เพจสภา',
    color: '#1a237e',
    gradFrom: '#0d1b6b',
    gradTo: '#5c6bc0',
    emoji: '🏛️',
    href: '#',
  },
  {
    id: 20,
    label: 'KC ScoreHub',
    color: '#00695c',
    gradFrom: '#004d40',
    gradTo: '#4db6ac',
    emoji: '📊',
    href: 'https://checkmark.sadaokc.com',
  },
  {
    id: 21,
    label: '% มาเรียน',
    color: '#827717',
    gradFrom: '#f57f17',
    gradTo: '#c8b400',
    emoji: '📅',
    href: '#',
  },
  {
    id: 22,
    label: 'โควตา ม.4',
    color: '#bf360c',
    gradFrom: '#8d1a00',
    gradTo: '#d84315',
    emoji: '🎯',
    href: 'https://quotam4.sadaokc.com',
  },
  {
    id: 23,
    label: 'ผ้าอนามัยฟรี',
    color: '#ad1457',
    gradFrom: '#880E4F',
    gradTo: '#f48fb1',
    emoji: '🌸',
    href: '#',
  },
  {
    id: 24,
    label: 'แก้ 0/ร/มผ',
    color: '#1565c0',
    gradFrom: '#0d47a1',
    gradTo: '#42a5f5',
    emoji: '✏️',
    href: '#',
  },
]

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logoArea}>
          <div className={styles.emblem}>🏆</div>
          <h1 className={styles.title}>
            <span className={styles.titleKC}>KC</span>
            <span className={styles.titleSmart}> SMART</span>
            <span className={styles.robotIcon}>🤖</span>
          </h1>
        </div>
        <p className={styles.subtitle}>Sadao Khanchai Kamphalanon Anusorn School</p>
      </header>

      {/* Menu Grid */}
      <section className={styles.grid}>
        {menuItems.map((item, index) => (
          <a
            key={item.id}
            href={item.href}
            className={styles.card}
            style={{
              '--grad-from': item.gradFrom,
              '--grad-to': item.gradTo,
              '--delay': `${index * 0.04}s`,
            }}
            target={item.href !== '#' ? '_blank' : undefined}
            rel="noreferrer"
          >
            <div className={styles.cardInner}>
              <div className={styles.iconWrap}>
                <span className={styles.emoji}>{item.emoji}</span>
              </div>
              <div className={styles.shine} />
            </div>
            <span className={styles.cardLabel}>{item.label}</span>
          </a>
        ))}
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} โรงเรียนสะเดา "ขรรค์ชัยกัมพลานนท์อนุสรณ์" · Powered by KC SMART</p>
      </footer>
    </main>
  )
}
