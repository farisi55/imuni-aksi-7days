// Data lengkap Kurikulum 7 Hari sesuai spesifikasi program
    const curriculumDays = [
      {
        day: 1,
        theme: 'PAUSE',
        subtitle: 'Berhenti Sejenak, Kembali Mengenali Diri',
        accentHex: '#2BB3B1',
        badgeBg: 'bg-[#2BB3B1]',
        softBg: 'bg-[#2BB3B1]/10',
        borderHex: 'border-[#2BB3B1]/30',
        textAccent: 'text-[#167D71]',
        expertBadge: null,
        focus: 'Mindful self-care dan kesadaran diri.',
        materi: [
          'Mengapa kesehatan emosional Bunda penting dalam pengasuhan?',
          'Mengenali tanda-tanda kelelahan fisik dan emosional.',
          'Memahami kebutuhan diri sebelum merespons kebutuhan orang lain.',
          'Mengenal konsep mindful self-care.',
          'Pentingnya menyediakan waktu untuk diri sendiri minimal 30 menit sehari.'
        ],
        specialBox: null,
        aktivitas: [
          'Melakukan me-time mindful minimal 30 menit.',
          'Mengidentifikasi kondisi emosi dan kebutuhan diri.',
          'Menulis refleksi: "Apa yang sebenarnya sedang aku butuhkan hari ini?"'
        ],
        output: [
          '1 lembar Self-Awareness Journal.',
          'Catatan aktivitas mindful self-care selama minimal 30 menit.',
          'Identifikasi minimal 1 kebutuhan diri yang perlu dipenuhi.'
        ],
        outcome: [
          'Bunda lebih mampu mengenali kondisi fisik dan emosionalnya.',
          'Bunda memahami pentingnya merawat diri sebagai bagian dari pengasuhan.',
          'Meningkatnya kesadaran untuk menyediakan waktu perawatan diri secara konsisten.'
        ]
      },
      {
        day: 2,
        theme: 'NAME',
        subtitle: 'Name It to Understand It',
        accentHex: '#F3732B',
        badgeBg: 'bg-[#F3732B]',
        softBg: 'bg-[#F3732B]/10',
        borderHex: 'border-[#F3732B]/30',
        textAccent: 'text-[#F3732B]',
        expertBadge: {
          speaker: 'Elis Yulia, M.Psi., Psikolog',
          schedule: 'Selasa, 01 Des 2026, 19.00 WIB via Zoom',
          partner: 'NEXPLUS'
        },
        focus: 'Mengenali, memberi nama, memvalidasi, dan menerima emosi.',
        materi: [
          'Mengenal berbagai jenis emosi: marah, sedih, kecewa, takut, cemas, dan bahagia.',
          'Memahami perbedaan emosi, pikiran, dan perilaku.',
          'Mengenali pemicu emosi (emotional triggers) dalam pengasuhan.',
          'Memahami bahwa semua emosi valid, tetapi tidak semua perilaku dapat dibenarkan.',
          'Belajar memvalidasi emosi tanpa menghakimi diri sendiri.'
        ],
        specialBox: null,
        aktivitas: [
          'Melakukan emotional check-in sebanyak 3 kali dalam sehari.',
          'Memberi nama pada emosi yang sedang dirasakan.',
          'Mencatat situasi yang memicu emosi.',
          'Menulis refleksi: "Apa yang membuatku merasa seperti ini?"'
        ],
        output: [
          '1 Emotion Tracker.',
          'Daftar minimal 3 pemicu emosi pribadi.',
          'Catatan hubungan antara situasi, pikiran, dan emosi.'
        ],
        outcome: [
          'Bunda lebih mampu mengidentifikasi dan memberi nama pada emosinya.',
          'Bunda memahami pemicu reaksi emosional dalam pengasuhan.',
          'Bunda mulai menerima emosi tanpa langsung melampiaskannya kepada anak.'
        ]
      },
      {
        day: 3,
        theme: 'BREATHE',
        subtitle: 'Breathe Before You React',
        accentHex: '#6786D8',
        badgeBg: 'bg-[#6786D8]',
        softBg: 'bg-[#6786D8]/10',
        borderHex: 'border-[#6786D8]/30',
        textAccent: 'text-[#6786D8]',
        expertBadge: {
          speaker: 'Sendi Kenia Savitri',
          schedule: 'Rabu, 02 Des 2026, 19.00 WIB via Zoom',
          partner: 'LA SAVORA'
        },
        focus: 'Mengatur napas dan mengambil jeda sebelum merespons.',
        materi: [
          'Memahami respons otomatis ketika menghadapi situasi pemicu emosi.',
          'Mengenal hubungan antara emosi, respons tubuh, dan perilaku.',
          'Teknik pernapasan sadar (conscious breathing).',
          'Mengapa jeda dapat membantu kita memilih respons yang lebih aman.',
          'Membedakan reaksi spontan dan respons yang disengaja.'
        ],
        specialBox: null,
        aktivitas: [
          'Mempraktikkan teknik pernapasan sadar ketika mulai merasa terpicu.',
          'Mengambil jeda sebelum menegur atau merespons perilaku anak.',
          'Melakukan refleksi: "Apakah responsku hari ini sudah sesuai dengan nilai pengasuhanku?"'
        ],
        output: [
          '1 Breath Practice Tracker.',
          'Dokumentasi minimal 1 pengalaman mengambil jeda sebelum bereaksi.',
          'Catatan perubahan respons sebelum dan sesudah mengambil jeda.'
        ],
        outcome: [
          'Bunda memiliki keterampilan dasar untuk menenangkan diri melalui pernapasan.',
          'Bunda lebih mampu menunda respons spontan ketika emosi meningkat.',
          'Berkurangnya kecenderungan merespons anak secara impulsif dalam situasi pemicu yang disadari.'
        ]
      },
      {
        day: 4,
        theme: 'GROUND',
        subtitle: 'Ground Yourself Before You Respond',
        accentHex: '#E5356B',
        badgeBg: 'bg-[#E5356B]',
        softBg: 'bg-[#E5356B]/10',
        borderHex: 'border-[#E5356B]/30',
        textAccent: 'text-[#E5356B]',
        expertBadge: null,
        focus: 'Teknik STOP dan grounding untuk mengelola emosi.',
        materi: [
          'Mengenali tanda tubuh saat emosi mulai meningkat.',
          'Mengenal teknik STOP:<ul class="mt-2 ml-4 space-y-1.5 list-disc text-slate-700"><li><strong>S — Stop:</strong> berhenti sejenak.</li><li><strong>T — Take a breath:</strong> ambil napas.</li><li><strong>O — Observe:</strong> amati pikiran, perasaan, dan sensasi tubuh.</li><li><strong>P — Proceed:</strong> lanjutkan dengan respons yang lebih sadar.</li></ul>',
          'Mengenal teknik grounding melalui lima indra.',
          'Memahami cara kembali ke kondisi saat ini (present moment).',
          'Menentukan kapan perlu mengambil waktu untuk menenangkan diri sebelum melanjutkan interaksi.'
        ],
        specialBox: null,
        aktivitas: [
          'Mempraktikkan teknik STOP ketika menghadapi situasi emosional.',
          'Melakukan grounding 5-4-3-2-1.',
          'Menulis pengalaman menggunakan teknik tersebut.'
        ],
        output: [
          '1 STOP & Grounding Practice Card.',
          'Catatan minimal 1 praktik grounding.',
          'Daftar teknik regulasi emosi yang paling nyaman bagi Bunda.'
        ],
        outcome: [
          'Bunda memiliki alternatif strategi ketika mengalami peningkatan emosi.',
          'Bunda lebih mampu menyadari kondisi diri sebelum mengambil tindakan.',
          'Bunda dapat memilih respons yang lebih aman dan tidak menyakiti diri sendiri maupun anak.'
        ]
      },
      {
        day: 5,
        theme: 'SPEAK',
        subtitle: 'Speak with Empathy, Set Boundaries with Respect',
        accentHex: '#D97706',
        badgeBg: 'bg-[#FDE368] text-slate-900',
        softBg: 'bg-[#FDE368]/25',
        borderHex: 'border-[#FDE368]',
        textAccent: 'text-amber-700',
        expertBadge: null,
        focus: 'Komunikasi asertif dalam pengasuhan.',
        materi: [
          'Mengenal tiga gaya komunikasi:<ul class="mt-2 ml-4 space-y-1 list-disc text-slate-700"><li>Pasif.</li><li>Agresif.</li><li>Asertif.</li></ul>',
          'Perbedaan menyampaikan emosi dan melampiaskan emosi.',
          'Mengenal teknik I-Message.',
          'Menyampaikan kebutuhan dan batasan diri tanpa mengancam atau mempermalukan anak.',
          'Melatih komunikasi yang tegas tetapi tetap menghargai perasaan anak.'
        ],
        specialBox: {
          title: '💬 Formula Komunikasi Asertif (I-Message)',
          formula: '“Saya merasa ... ketika ... Saya berharap ...”',
          example: '“Bunda merasa khawatir ketika mainan dilempar. Bunda berharap kita bisa menyampaikan rasa kesal tanpa melempar barang.”'
        },
        aktivitas: [
          'Mempraktikkan minimal satu kalimat I-Message.',
          'Mengubah satu kalimat reaktif menjadi kalimat asertif.',
          'Berlatih menyampaikan batasan dengan tenang.'
        ],
        output: [
          '1 Assertive Communication Worksheet.',
          'Minimal 2 contoh kalimat komunikasi asertif.',
          'Dokumentasi praktik komunikasi asertif bersama anak.'
        ],
        outcome: [
          'Bunda lebih mampu menyampaikan perasaan dan kebutuhan secara asertif.',
          'Bunda memahami cara menetapkan batasan tanpa kekerasan verbal.',
          'Terbangunnya pola komunikasi yang lebih menghargai diri sendiri dan anak.'
        ]
      },
      {
        day: 6,
        theme: 'LISTEN',
        subtitle: 'Listen to Understand, Not to Judge',
        accentHex: '#6786D8',
        badgeBg: 'bg-[#6786D8]',
        softBg: 'bg-[#6786D8]/10',
        borderHex: 'border-[#6786D8]/30',
        textAccent: 'text-[#6786D8]',
        expertBadge: null,
        focus: 'Active listening dan validasi emosi anak.',
        materi: [
          'Mengapa anak membutuhkan ruang aman untuk bercerita?',
          'Memahami perbedaan mendengar dan mendengarkan secara aktif.',
          'Mengenal teknik active listening.',
          'Memvalidasi emosi anak tanpa buru-buru memberi nasihat.',
          'Menghindari respons yang menyalahkan, meremehkan, atau menghakimi.',
          'Mengenali tanda anak membutuhkan bantuan ketika mengalami bullying.'
        ],
        specialBox: null,
        aktivitas: [
          'Menyediakan waktu khusus untuk mendengarkan cerita anak.',
          'Mempraktikkan active listening tanpa memotong pembicaraan.',
          'Memvalidasi emosi anak dengan kalimat yang suportif.',
          'Mengajak anak mengenali orang dewasa tepercaya yang bisa dimintai bantuan.'
        ],
        output: [
          '1 Active Listening Checklist.',
          'Catatan pengalaman mendengarkan anak.',
          'Minimal 3 contoh kalimat validasi emosi.',
          'Daftar orang dewasa tepercaya yang dapat dihubungi anak.'
        ],
        outcome: [
          'Bunda lebih mampu mendengarkan anak tanpa langsung menghakimi.',
          'Anak mendapatkan kesempatan untuk menyampaikan perasaan dan pengalaman.',
          'Bunda lebih siap merespons cerita anak tentang konflik atau bullying dengan empati dan dukungan.'
        ]
      },
      {
        day: 7,
        theme: 'CONNECT',
        subtitle: 'Connect, Commit, and Create Safe Spaces',
        accentHex: '#167D71',
        badgeBg: 'bg-[#167D71]',
        softBg: 'bg-[#2BB3B1]/10',
        borderHex: 'border-[#167D71]/30',
        textAccent: 'text-[#167D71]',
        expertBadge: null,
        focus: 'Membangun komitmen keluarga yang aman secara emosional.',
        materi: [
          'Mengenal karakteristik keluarga yang aman secara emosional.',
          'Memahami pentingnya hubungan yang saling menghargai dan batasan yang sehat.',
          'Mengidentifikasi perilaku yang dapat melukai secara verbal maupun emosional.',
          'Mengenalkan respons keluarga ketika anak menjadi korban, pelaku, atau saksi bullying.',
          'Membangun kesepakatan keluarga tentang komunikasi dan perilaku saling menghormati.',
          'Mengetahui kapan dan kepada siapa harus mencari bantuan.'
        ],
        specialBox: null,
        aktivitas: [
          'Membuat Family Emotional Safety Commitment.',
          'Menyusun 3 kesepakatan keluarga untuk saling menghargai.',
          'Membicarakan cara meminta bantuan ketika menghadapi situasi tidak aman.',
          'Menyusun rencana kebiasaan baik yang akan dilanjutkan selama 7 hari habituasi.'
        ],
        output: [
          '1 Family Emotional Safety Commitment.',
          'Minimal 3 kesepakatan keluarga.',
          '1 Personal Action Plan untuk melanjutkan praktik setelah challenge.',
          'Daftar kontak orang dewasa atau pihak tepercaya untuk meminta bantuan.'
        ],
        outcome: [
          'Bunda memiliki komitmen yang lebih jelas dalam membangun keluarga aman secara emosional.',
          'Keluarga memiliki kesepakatan sederhana tentang komunikasi dan penghargaan terhadap batasan.',
          'Bunda memahami langkah awal yang perlu dilakukan ketika anak mengalami atau terlibat dalam bullying.',
          'Terbentuknya rencana pembiasaan yang dapat diterapkan setelah challenge.'
        ]
      }
    ];

    let activeDay = 1;
    let showAllDays = false;

    const dayTabsContainer = document.getElementById('dayTabsContainer');
    const curriculumContentContainer = document.getElementById('curriculumContentContainer');
    const toggleAllDaysBtn = document.getElementById('toggleAllDaysBtn');
    const toggleAllDaysLabel = document.getElementById('toggleAllDaysLabel');
    const dayPagerControls = document.getElementById('dayPagerControls');
    const prevDayBtn = document.getElementById('prevDayBtn');
    const nextDayBtn = document.getElementById('nextDayBtn');
    const dayIndicatorText = document.getElementById('dayIndicatorText');

    // Render tombol tab untuk Hari 1 s.d. Hari 7
    function renderTabs() {
      dayTabsContainer.innerHTML = curriculumDays.map(item => {
        const isSelected = !showAllDays && item.day === activeDay;
        const activeClasses = isSelected
          ? `${item.badgeBg} ${item.day === 5 ? 'text-slate-900' : 'text-white'} shadow-md scale-[1.02]`
          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80';

        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isSelected}"
            onclick="setActiveDay(${item.day})"
            class="shrink-0 px-3.5 sm:px-4 py-2.5 rounded-2xl font-fredoka font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 ${activeClasses}"
          >
            <span>Hari ${item.day}</span>
            <span class="opacity-80">•</span>
            <span>${item.theme}</span>
            ${item.expertBadge ? '<span class="ml-0.5 text-[10px] bg-white/90 text-[#E5356B] px-1.5 py-0.5 rounded-full font-extrabold">Zoom</span>' : ''}
          </button>
        `;
      }).join('');
    }

    // Membuat markup HTML satu kartu hari
    function createDayCardHTML(item) {
      const expertBannerHTML = item.expertBadge
        ? `
          <div class="mt-4 bg-gradient-to-r from-[#E5356B] to-[#F3732B] text-white rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm">
            <div class="flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0 text-base">🎓</span>
              <div>
                <p class="font-fredoka font-bold text-xs sm:text-sm uppercase tracking-wide">
                  Pendampingan Expert • Partner: ${item.expertBadge.partner}
                </p>
                <p class="text-xs sm:text-sm font-semibold text-white/95">
                  ${item.expertBadge.speaker} &nbsp;|&nbsp; ${item.expertBadge.schedule}
                </p>
              </div>
            </div>
            <a href="#expert" class="self-start sm:self-center text-xs font-fredoka font-bold bg-white text-[#E5356B] px-3 py-1.5 rounded-xl hover:bg-[#FDE368] hover:text-slate-900 transition-colors">
              Lihat Profil Expert
            </a>
          </div>
        `
        : '';

      const specialBoxHTML = item.specialBox
        ? `
          <div class="mt-5 bg-[#FDE368]/35 border-2 border-[#FDE368] rounded-2xl p-4 sm:p-5">
            <p class="font-fredoka font-bold text-sm sm:text-base text-[#1E293B]">
              ${item.specialBox.title}
            </p>
            <p class="font-fredoka font-bold text-base sm:text-lg text-[#167D71] mt-1.5">
              ${item.specialBox.formula}
            </p>
            <p class="text-xs sm:text-sm text-slate-700 mt-2 italic bg-white/80 p-3 rounded-xl border border-amber-200/70">
              <strong>Contoh:</strong> ${item.specialBox.example}
            </p>
          </div>
        `
        : '';

      return `
        <article class="day-card-enter bg-[#FAF6EE] rounded-[2rem] p-6 sm:p-8 border-2 ${item.borderHex} shadow-card">
          <!-- Header Hari -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
            <div>
              <div class="inline-flex items-center gap-2 ${item.badgeBg} ${item.day === 5 ? 'text-slate-900' : 'text-white'} font-fredoka font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-sm">
                <span>HARI ${item.day} — ${item.theme}</span>
              </div>
              <h3 class="font-fredoka text-2xl sm:text-3xl font-bold text-[#167D71] mt-2.5">
                ${item.subtitle}
              </h3>
            </div>

            <!-- Fokus Pill -->
            <div class="bg-white px-4 py-3 rounded-2xl border border-slate-200/80 sm:max-w-xs">
              <span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Fokus Utama</span>
              <span class="font-fredoka font-semibold text-sm sm:text-base ${item.textAccent}">${item.focus}</span>
            </div>
          </div>

          ${expertBannerHTML}

          <!-- Grid 2 Kolom: Materi & Aktivitas -->
          <div class="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <!-- Kolom Kiri: Materi yang Dipelajari + Gambar Jurnal Imuni Aksi -->
            <div class="lg:col-span-7 space-y-5">
              <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-sm">
                <div class="flex items-center gap-2.5 mb-4">
                  <span class="w-8 h-8 rounded-xl ${item.softBg} ${item.textAccent} flex items-center justify-center font-fredoka font-bold text-sm">📚</span>
                  <h4 class="font-fredoka text-lg font-bold text-[#1E293B]">Materi yang Dipelajari</h4>
                </div>
                <ol class="space-y-3 text-sm sm:text-base text-slate-700 list-decimal ml-5">
                  ${item.materi.map(m => `<li class="pl-1 leading-relaxed">${m}</li>`).join('')}
                </ol>

                ${specialBoxHTML}
              </div>

              <!-- Sisipan Gambar Jurnal Imuni Aksi Tepat di Bawah Materi yang Dipelajari -->
              <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#F4A9C1]/45 shadow-sm">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-7 h-7 rounded-lg bg-[#F4A9C1]/30 text-[#E5356B] flex items-center justify-center text-sm">📖</span>
                    <h5 class="font-fredoka font-bold text-sm sm:text-base text-[#167D71]">
                      Paket Jurnal &amp; Printable Pendampingan 7 Hari
                    </h5>
                  </div>
                  <button
                    type="button"
                    onclick="openImageLightbox(ASSETS.journal, 'Paket Jurnal & Printable Pendampingan 7 Hari — Hari ${item.day}: ${item.theme}')"
                    class="text-xs font-fredoka font-semibold text-[#E5356B] hover:underline"
                  >
                    🔍 Klik untuk perbesar
                  </button>
                </div>
                <button
                  type="button"
                  onclick="openImageLightbox(ASSETS.journal, 'Paket Jurnal & Printable Pendampingan 7 Hari — Hari ${item.day}: ${item.theme}')"
                  class="group block w-full overflow-hidden rounded-xl bg-[#FAF6EE] p-2 border border-pink-100 focus:outline-none"
                  aria-label="Perbesar Gambar Paket Jurnal dan Printable Pendampingan 7 Hari"
                >
                  <img
                    src="${ASSETS.journal}"
                    alt="Paket Jurnal dan Printable Pendampingan 7 Hari Imuni Aksi"
                    class="w-full h-auto max-h-[380px] mx-auto rounded-lg object-contain group-hover:scale-[1.01] transition-transform"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x450/FAF6EE/167D71?text=Journal+Imuni+Aksi';"
                  />
                </button>
              </div>
            </div>

            <!-- Kolom Kanan: Aktivitas Challenge, Output & Outcome -->
            <div class="lg:col-span-5 space-y-5">
              
              <!-- Aktivitas Challenge -->
              <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                <div class="flex items-center gap-2.5 mb-3">
                  <span class="w-8 h-8 rounded-xl bg-[#FDE368]/60 text-slate-900 flex items-center justify-center font-fredoka font-bold text-sm">✨</span>
                  <h4 class="font-fredoka text-base sm:text-lg font-bold text-[#1E293B]">Aktivitas Challenge</h4>
                </div>
                <ul class="space-y-2.5 text-sm text-slate-700">
                  ${item.aktivitas.map(a => `
                    <li class="flex items-start gap-2.5">
                      <span class="w-5 h-5 rounded-md ${item.softBg} ${item.textAccent} font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">✓</span>
                      <span class="leading-relaxed">${a}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <!-- Output Lembar Kerja -->
              <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                <div class="flex items-center gap-2.5 mb-3">
                  <span class="w-8 h-8 rounded-xl bg-[#F4A9C1]/35 text-[#E5356B] flex items-center justify-center font-fredoka font-bold text-sm">📝</span>
                  <h4 class="font-fredoka text-base sm:text-lg font-bold text-[#1E293B]">Output</h4>
                </div>
                <ul class="space-y-2 text-sm text-slate-700">
                  ${item.output.map(o => `
                    <li class="flex items-start gap-2.5">
                      <span class="text-[#E5356B] font-bold shrink-0">•</span>
                      <span class="leading-relaxed">${o}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <!-- Outcome yang Dicapai -->
              <div class="bg-gradient-to-br from-[#167D71] to-[#11645a] text-white rounded-2xl p-5 shadow-sm">
                <div class="flex items-center gap-2.5 mb-3">
                  <span class="w-8 h-8 rounded-xl bg-white/15 text-[#FDE368] flex items-center justify-center font-fredoka font-bold text-sm">🌱</span>
                  <h4 class="font-fredoka text-base sm:text-lg font-bold text-[#FDE368]">Outcome</h4>
                </div>
                <ul class="space-y-2 text-sm text-white/95">
                  ${item.outcome.map(out => `
                    <li class="flex items-start gap-2.5">
                      <span class="text-[#FDE368] font-bold shrink-0">★</span>
                      <span class="leading-relaxed">${out}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

            </div>

          </div>
        </article>
      `;
    }

    // Merender tampilan kurikulum (mode 1 hari aktif atau semua 7 hari)
    function renderCurriculum() {
      renderTabs();

      if (showAllDays) {
        curriculumContentContainer.innerHTML = curriculumDays
          .map(item => createDayCardHTML(item))
          .join('');
        toggleAllDaysLabel.textContent = 'Tampilkan Per Hari (Tab)';
        toggleAllDaysBtn.classList.add('bg-[#167D71]', 'text-white');
        toggleAllDaysBtn.classList.remove('bg-white', 'text-[#167D71]');
        dayPagerControls.classList.add('hidden');
      } else {
        const selectedItem = curriculumDays.find(d => d.day === activeDay) || curriculumDays[0];
        curriculumContentContainer.innerHTML = createDayCardHTML(selectedItem);
        toggleAllDaysLabel.textContent = 'Tampilkan Semua 7 Hari';
        toggleAllDaysBtn.classList.remove('bg-[#167D71]', 'text-white');
        toggleAllDaysBtn.classList.add('bg-white', 'text-[#167D71]');
        dayPagerControls.classList.remove('hidden');

        dayIndicatorText.textContent = `Hari ${activeDay} dari ${curriculumDays.length} — ${selectedItem.theme}`;
        prevDayBtn.disabled = activeDay <= 1;
        nextDayBtn.disabled = activeDay >= curriculumDays.length;
      }
    }

    // Mengubah hari aktif saat tab diklik
    function setActiveDay(dayNumber) {
      activeDay = dayNumber;
      showAllDays = false;
      renderCurriculum();
    }

    // Memilih hari tertentu dan menggulir lembut ke bagian kurikulum
    function selectDayAndScroll(dayNumber) {
      setActiveDay(dayNumber);
      const kurikulumSection = document.getElementById('kurikulum');
      if (kurikulumSection) {
        kurikulumSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    // Event listener tombol Toggle Semua Hari
    toggleAllDaysBtn.addEventListener('click', () => {
      showAllDays = !showAllDays;
      renderCurriculum();
    });

    // Event listener navigasi Hari Sebelumnya & Hari Berikutnya
    prevDayBtn.addEventListener('click', () => {
      if (activeDay > 1) {
        activeDay -= 1;
        renderCurriculum();
        document.getElementById('kurikulum').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    nextDayBtn.addEventListener('click', () => {
      if (activeDay < curriculumDays.length) {
        activeDay += 1;
        renderCurriculum();
        document.getElementById('kurikulum').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // Navigasi menu mobile
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
    const menuIconOpen = document.getElementById('menuIconOpen');
    const menuIconClose = document.getElementById('menuIconClose');

    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenuDrawer.classList.contains('hidden');
      mobileMenuDrawer.classList.toggle('hidden');
      menuIconOpen.classList.toggle('hidden', !isHidden);
      menuIconClose.classList.toggle('hidden', isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuDrawer.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Notifikasi Toast & Salin Teks ke Clipboard
    let toastTimeout;
    function showToast(message) {
      const toastEl = document.getElementById('toastNotification');
      const toastMsgEl = document.getElementById('toastMessage');
      toastMsgEl.textContent = message;
      toastEl.classList.remove('opacity-0', 'pointer-events-none');
      toastEl.classList.add('opacity-100');

      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toastEl.classList.add('opacity-0', 'pointer-events-none');
        toastEl.classList.remove('opacity-100');
      }, 2800);
    }

    function copyTextToClipboard(text, successMsg) {
      try {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast(successMsg);
      } catch (err) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(successMsg));
        }
      }
    }

    // Fungsi Modal Lightbox untuk Memperbesar Flyer & Jurnal
    const imageLightboxModal = document.getElementById('imageLightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');

    function openImageLightbox(src, caption) {
      lightboxImage.src = src;
      lightboxImage.alt = caption || 'Pratinjau Gambar';
      lightboxCaption.textContent = caption || 'Pratinjau Gambar';
      imageLightboxModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeImageLightbox() {
      imageLightboxModal.classList.add('hidden');
      lightboxImage.src = '';
      document.body.style.overflow = '';
    }

    function handleLightboxBackdropClick(event) {
      if (event.target === imageLightboxModal) {
        closeImageLightbox();
      }
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !imageLightboxModal.classList.contains('hidden')) {
        closeImageLightbox();
      }
    });

    // Inisialisasi tampilan awal saat halaman selesai dimuat
    window.addEventListener('DOMContentLoaded', () => {
      renderCurriculum();
    });
