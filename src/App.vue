<template>
  <div class="wave-container">
    <WaveCanvas />
    <div class="download-section">
      <h1>快速存取中心</h1>
      
      <!-- 內網系統連結 -->
      <div class="internal-link-section">
        <h2>🌐 內網系統</h2>
        <div class="link-grid">
          <div class="link-card">
            <h3>系統 A</h3>
            <a href="#" class="access-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              前往系統
            </a>
          </div>
          
          <div class="link-card">
            <h3>系統 B</h3>
            <a href="#" class="access-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              前往系統
            </a>
          </div>
          
          <div class="link-card">
            <h3>系統 C</h3>
            <a href="#" class="access-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              前往系統
            </a>
          </div>
          
          <div class="link-card">
            <h3>文件中心</h3>
            <a href="#" class="access-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              前往系統
            </a>
          </div>
        </div>
      </div>
      
      <!-- APK 下載區 -->
      <div class="apk-section">
        <h2>� 應用程式下載</h2>
        <div class="apk-card">
          <h3>Current (最新版本)</h3>
          <div class="apk-buttons">
            <a href="/-/raw/main/src/apk/current/app-current.apk" download class="download-button primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              下載最新版
            </a>
            <button @click="showHistoryModal = true" class="history-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              查看歷史版本
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 歷史版本 Modal -->
    <div v-if="showHistoryModal" class="modal-overlay" @click="showHistoryModal = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>📦 歷史版本</h2>
          <button class="close-button" @click="showHistoryModal = false">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="modal-body">
          <table>
            <thead>
              <tr>
                <th>版本</th>
                <th>下載</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>v3.2.10</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.10.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.9</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.9.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.8</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.8.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.7</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.7.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.6</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.6.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.5</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.5.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.4</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.4.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.3</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.3.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.2</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.2.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.1</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.1.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.2.0</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.2.0.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v3.1.0</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v3.1.0.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v2.1.0</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v2.1.0.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v1.1.0</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v1.1.0.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v1.0</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v1.0.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
              <tr>
                <td>v0.0</td>
                <td>
                  <a href="/-/raw/main/src/apk/history/app-v0.0.apk" download>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    下載
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import WaveCanvas from './components/WaveCanvas.vue'
import { ref } from 'vue'

const showHistoryModal = ref(false)
</script>

<style scoped>
.wave-container {
  width: 100%;
  height: 100%;
  position: relative;
  background: linear-gradient(to bottom, 
    rgba(255, 255, 144, 0.5) 13.9423%, 
    rgba(193, 236, 200, 0.5) 39.9038%, 
    rgba(162, 226, 227, 0.5) 63.9423%, 
    rgba(147, 221, 241, 0.5) 78.8462%, 
    rgba(51, 145, 255, 0.5) 100%);
  overflow-y: auto;
}

.download-section {
  position: relative;
  z-index: 10;
  max-width: 900px;
  margin: 0 auto;
  padding: 80px 20px 60px;
}

h1 {
  text-align: center;
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 50px;
  text-shadow: 2px 2px 4px rgba(255, 255, 255, 0.8);
  font-weight: bold;
  line-height: 1.2;
  word-break: break-word;
}

h2 {
  font-size: 1.5rem;
  color: #34495e;
  margin-bottom: 20px;
  text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.6);
}

h2 {
  font-size: 1.5rem;
  color: #34495e;
  margin-bottom: 20px;
  text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.6);
}

.internal-link-section {
  background: linear-gradient(to bottom, 
    rgba(160, 245, 255, 0.5) 0%, 
    rgba(207, 250, 255, 0.5) 29%, 
    rgba(231, 253, 255, 0.5) 57%, 
    rgba(243, 254, 255, 0.5) 89%, 
    rgba(255, 255, 255, 0.5) 100%);
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
}

.link-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.link-card {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
}

.link-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  background: rgba(255, 255, 255, 0.4);
}

.link-card h3 {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-bottom: 15px;
  font-weight: 600;
}

.access-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 32px;
  background: linear-gradient(90deg, #399DFF 0%, #6BC5FF 20%, #9CECFF 40%, #CDF5FF 69%, #E6FAFF 89%, #FFFFFF 100%);
  color: #2c3e50;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(57, 157, 255, 0.4);
}

.access-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(57, 157, 255, 0.6);
}

.access-button svg {
  width: 22px;
  height: 22px;
}

.current-version,
.history-versions {
  background: linear-gradient(to bottom, 
    rgba(160, 245, 255, 0.5) 0%, 
    rgba(207, 250, 255, 0.5) 29%, 
    rgba(231, 253, 255, 0.5) 57%, 
    rgba(243, 254, 255, 0.5) 89%, 
    rgba(255, 255, 255, 0.5) 100%);
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
}

table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.1);
}

thead {
  background: rgba(51, 145, 255, 0.8);
}

thead th {
  color: white;
  padding: 16px;
  text-align: center;
  font-weight: 600;
  font-size: 1.1rem;
}

thead th:first-child {
  border-top-left-radius: 8px;
  text-align: left;
  padding-left: 30px;
  width: 70%;
}

thead th:last-child {
  border-top-right-radius: 8px;
  width: 30%;
}

tbody tr {
  background: rgba(255, 255, 255, 0.2);
  transition: all 0.2s ease;
}

tbody tr:nth-child(even) {
  background: rgba(162, 226, 227, 0.2);
}

tbody tr:hover {
  background: rgba(147, 221, 241, 0.4);
}

tbody td {
  padding: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

tbody td:first-child {
  padding-left: 30px;
  font-weight: 500;
  color: #2c3e50;
}

tbody td:last-child {
  text-align: center;
}

tbody tr:last-child td:first-child {
  border-bottom-left-radius: 8px;
}

tbody tr:last-child td:last-child {
  border-bottom-right-radius: 8px;
}

tbody tr:last-child td {
  border-bottom: none;
}

a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 24px;
  background: rgba(51, 145, 255, 0.9);
  color: white;
  text-decoration: none;
  border-radius: 20px;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 6px rgba(51, 145, 255, 0.3);
}

a:hover {
  box-shadow: 0 4px 12px rgba(51, 145, 255, 0.5);
  transform: scale(1.05);
}

a svg {
  width: 18px;
  height: 18px;
}

.current-version thead {
  background: rgba(56, 239, 125, 0.8);
}

.current-version table tbody tr:nth-child(even) {
  background: rgba(193, 236, 200, 0.3);
}

.current-version table tbody tr:hover {
  background: rgba(193, 236, 200, 0.5);
}

.current-version a {
  background: rgba(56, 239, 125, 0.9);
  box-shadow: 0 2px 6px rgba(56, 239, 125, 0.3);
}

.current-version a:hover {
  box-shadow: 0 4px 12px rgba(56, 239, 125, 0.5);
}

.access-button svg {
  width: 22px;
  height: 22px;
}

.apk-section {
  background: linear-gradient(to bottom, 
    rgba(160, 245, 255, 0.5) 0%, 
    rgba(207, 250, 255, 0.5) 29%, 
    rgba(231, 253, 255, 0.5) 57%, 
    rgba(243, 254, 255, 0.5) 89%, 
    rgba(255, 255, 255, 0.5) 100%);
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
}

.apk-card {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
}

.apk-card h3 {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-bottom: 20px;
  font-weight: 600;
}

.apk-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

.download-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 32px;
  background: linear-gradient(270deg, #FFFF90 14%, #C1EBC7 35%, #A2E2E3 49%, #93DDF1 63%, #3391FF 100%);
  color: #2c3e50;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(51, 145, 255, 0.4);
  border: none;
  cursor: pointer;
}

.download-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(51, 145, 255, 0.6);
}

.history-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  background: linear-gradient(90deg, #399DFF 0%, #6BC5FF 20%, #9CECFF 40%, #CDF5FF 69%, #E6FAFF 89%, #FFFFFF 100%);
  color: #2c3e50;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(57, 157, 255, 0.4);
  border: none;
  cursor: pointer;
}

.history-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(57, 157, 255, 0.6);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  background: white;
  border-radius: 16px;
  width: 90%;
  max-width: 700px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 30px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: #2c3e50;
  text-shadow: none;
}

.close-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.close-button:hover {
  background: rgba(0, 0, 0, 0.1);
}

.close-button svg {
  color: #666;
}

.modal-body {
  padding: 20px 30px;
  overflow-y: auto;
}

.modal-body table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
}

.modal-body thead {
  position: sticky;
  top: 0;
  background: rgba(51, 145, 255, 0.9);
  z-index: 10;
}

.modal-body thead th {
  color: white;
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;
}

.modal-body thead th:first-child {
  width: 60%;
  padding-left: 30px;
}

.modal-body thead th:last-child {
  text-align: center;
  width: 40%;
}

.modal-body tbody tr {
  background: white;
  transition: background 0.2s ease;
}

.modal-body tbody tr:nth-child(even) {
  background: rgba(162, 226, 227, 0.15);
}

.modal-body tbody tr:hover {
  background: rgba(147, 221, 241, 0.3);
}

.modal-body tbody td {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  color: #2c3e50;
  font-weight: 500;
}

.modal-body tbody td:first-child {
  padding-left: 30px;
}

.modal-body tbody td:last-child {
  text-align: center;
}

.modal-body tbody tr:last-child td {
  border-bottom: none;
}

.modal-body a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 18px;
  background: rgba(51, 145, 255, 0.9);
  color: white;
  text-decoration: none;
  border-radius: 15px;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 6px rgba(51, 145, 255, 0.3);
}

.modal-body a:hover {
  box-shadow: 0 4px 12px rgba(51, 145, 255, 0.5);
  transform: scale(1.05);
}

.modal-body a svg {
  width: 16px;
  height: 16px;
}

@media (max-width: 768px) {
  h1 {
    font-size: 1.7rem;
    margin-bottom: 25px;
    padding: 0 10px;
    margin-top: 20px;
  }
  
  h2 {
    font-size: 1.2rem;
  }
  
  .download-section {
    padding: 60px 15px 40px;
    max-width: 100%;
  }
  
  .internal-link-section,
  .apk-section {
    padding: 20px 15px;
    border-radius: 8px;
  }
  
  .link-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  
  .link-card {
    padding: 12px;
  }
  
  .link-card h3 {
    font-size: 0.95rem;
    margin-bottom: 10px;
  }
  
  .access-button {
    padding: 8px 16px;
    font-size: 0.85rem;
  }
  
  .access-button svg {
    width: 16px;
    height: 16px;
  }
  
  .apk-card {
    padding: 15px;
  }
  
  .apk-card h3 {
    font-size: 1.1rem;
    margin-bottom: 15px;
  }
  
  .apk-buttons {
    flex-direction: column;
    gap: 10px;
  }
  
  .download-button,
  .history-button {
    width: 100%;
    justify-content: center;
    padding: 12px 20px;
    font-size: 1rem;
  }
  
  .modal-content {
    width: 95%;
    max-height: 85vh;
    border-radius: 12px;
  }
  
  .modal-header {
    padding: 15px 20px;
  }
  
  .modal-header h2 {
    font-size: 1.2rem;
  }
  
  .modal-body {
    padding: 15px 20px;
  }
  
  .modal-body table {
    font-size: 0.85rem;
  }
  
  .modal-body thead th,
  .modal-body tbody td {
    padding: 10px 12px;
  }
  
  .modal-body thead th:first-child,
  .modal-body tbody td:first-child {
    padding-left: 15px;
  }
  
  .modal-body a {
    padding: 5px 12px;
    font-size: 0.8rem;
  }
  
  .modal-body a svg {
    width: 14px;
    height: 14px;
  }
}

/* 平板尺寸 */
@media (min-width: 769px) and (max-width: 1024px) {
  h1 {
    font-size: 2rem;
  }
  
  .download-section {
    padding: 80px 30px 50px;
  }
  
  .link-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .internal-link-section,
  .apk-section {
    padding: 25px;
  }
}

/* 小手機 */
@media (max-width: 480px) {
  h1 {
    font-size: 1.45rem;
    margin-bottom: 18px;
    line-height: 1.3;
    margin-top: 15px;
  }
  
  h2 {
    font-size: 1.05rem;
    margin-bottom: 12px;
  }
  
  .download-section {
    padding: 50px 10px 30px;
  }
  
  .internal-link-section,
  .apk-section {
    padding: 15px 10px;
    margin-bottom: 20px;
  }
  
  .link-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  
  .link-card {
    padding: 10px;
  }
  
  .link-card h3 {
    font-size: 0.9rem;
    margin-bottom: 8px;
  }
  
  .access-button {
    padding: 8px 12px;
    font-size: 0.8rem;
    white-space: nowrap;
  }
  
  .access-button svg {
    width: 14px;
    height: 14px;
  }
  
  .download-button,
  .history-button {
    padding: 10px 16px;
    font-size: 0.95rem;
  }
  
  .modal-content {
    width: 98%;
  }
  
  .modal-header {
    padding: 12px 15px;
  }
  
  .modal-header h2 {
    font-size: 1.1rem;
  }
  
  .modal-body {
    padding: 12px 15px;
  }
  
  .modal-body table {
    font-size: 0.8rem;
  }
  
  .modal-body thead th,
  .modal-body tbody td {
    padding: 8px 10px;
  }
  
  .modal-body thead th:first-child,
  .modal-body tbody td:first-child {
    padding-left: 12px;
  }
}

/* 大螢幕優化 */
@media (min-width: 1440px) {
  .download-section {
    max-width: 1200px;
  }
  
  .link-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* 橫向手機 */
@media (max-height: 500px) and (orientation: landscape) {
  .download-section {
    padding-top: 40px;
  }
  
  h1 {
    font-size: 1.1rem;
    margin-bottom: 12px;
  }
}
</style>
