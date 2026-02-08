const { createApp, ref, computed, onMounted, watch } = Vue;

createApp({
  setup() {
    // Состояние приложения
    const currentPage = ref('home');
    const mobileMenuOpen = ref(false);
    const selectedClub = ref(null);
    const accountTab = ref('enrollments');
    
    // Модальное окно для детей
    const childModalOpen = ref(false);
    const editingChildId = ref(null);
    const childForm = ref({
      name: '',
      age: '',
      gender: 'male',
      interests: [],
      notes: ''
    });
    
    // Фильтры поиска
    const searchFilters = ref({
      location: '',
      age: '',
      category: '',
      weekday: ''
    });
    
    // Профиль ребенка для рекомендаций
    const childProfile = ref({
      age: 8,
      interests: ['Рисование', 'Футбол', 'Программирование']
    });
    
    // Настройки пользователя
    const settings = ref({
      emailNotifications: true,
      browserNotifications: true,
      reminders: true
    });
    
    // Данные приложения
    const categories = ref([
      { id: 1, name: 'Спорт', icon: 'fas fa-futbol', color: '#4CAF50' },
      { id: 2, name: 'Искусство', icon: 'fas fa-palette', color: '#9C27B0' },
      { id: 3, name: 'Наука', icon: 'fas fa-flask', color: '#2196F3' },
      { id: 4, name: 'Языки', icon: 'fas fa-language', color: '#FF9800' },
      { id: 5, name: 'Танцы', icon: 'fas fa-music', color: '#E91E63' },
      { id: 6, name: 'Техника', icon: 'fas fa-robot', color: '#795548' },
      { id: 7, name: 'Музыка', icon: 'fas fa-guitar', color: '#FF5722' },
      { id: 8, name: 'Театр', icon: 'fas fa-theater-masks', color: '#3F51B5' }
    ]);
    
    const interests = ref([
      'Рисование', 'Футбол', 'Программирование', 'Танцы', 'Пение', 
      'Математика', 'Английский язык', 'Шахматы', 'Плавание', 'Гимнастика',
      'Робототехника', 'Лепка', 'Актерское мастерство', 'Фотография'
    ]);
    
    // Кружки с координатами для Иркутска
    const clubs = ref([
      { 
        id: 1, 
        name: 'Футбольная школа "Чемпион"', 
        category: 'Спорт', 
        location: 'Правобережный район', 
        ageRange: '6-12 лет', 
        schedule: 'Понедельник, среда 16:00-18:00', 
        price: 3000, 
        address: 'ул. Ленина, 15, Иркутск', 
        description: 'Профессиональные тренировки по футболу для детей. Опытные тренеры, современное оборудование.', 
        contacts: '+7 (999) 123-45-67', 
        rating: 4.8,
        coordinates: [52.2864, 104.2807]
      },
      { 
        id: 2, 
        name: 'Художественная студия "Радуга"', 
        category: 'Искусство', 
        location: 'Октябрьский район', 
        ageRange: '5-14 лет', 
        schedule: 'Вторник, четверг 15:00-17:00', 
        price: 2500, 
        address: 'ул. Карла Маркса, 8, Иркутск', 
        description: 'Обучение рисованию, живописи, композиции. Развитие творческих способностей.', 
        contacts: '+7 (999) 234-56-78', 
        rating: 4.9,
        coordinates: [52.2894, 104.3056]
      },
      { 
        id: 3, 
        name: 'Программирование для детей "Кодландия"', 
        category: 'Наука', 
        location: 'Свердловский район', 
        ageRange: '9-16 лет', 
        schedule: 'Среда, пятница 17:00-19:00', 
        price: 4000, 
        address: 'ул. Байкальская, 22, Иркутск', 
        description: 'Изучение основ программирования, создание игр и приложений.', 
        contacts: '+7 (999) 345-67-89', 
        rating: 4.7,
        coordinates: [52.2754, 104.3456]
      },
      { 
        id: 4, 
        name: 'Танцевальная студия "Грация"', 
        category: 'Танцы', 
        location: 'Ленинский район', 
        ageRange: '4-12 лет', 
        schedule: 'Понедельник, среда, пятница 16:30-18:00', 
        price: 2800, 
        address: 'ул. Декабрьских Событий, 12, Иркутск', 
        description: 'Обучение современным и классическим танцам. Участие в конкурсах.', 
        contacts: '+7 (999) 456-78-90', 
        rating: 4.6,
        coordinates: [52.2694, 104.3207]
      },
      { 
        id: 5, 
        name: 'Английский клуб "Лингва"', 
        category: 'Языки', 
        location: 'Правобережный район', 
        ageRange: '7-15 лет', 
        schedule: 'Вторник, четверг 16:00-17:30', 
        price: 3200, 
        address: 'ул. Гоголя, 5, Иркутск', 
        description: 'Изучение английского языка в игровой форме с носителями языка.', 
        contacts: '+7 (999) 567-89-01', 
        rating: 4.8,
        coordinates: [52.2834, 104.2907]
      }
    ]);
    
    // Дети пользователя
    const userChildren = ref([
      { id: 1, name: 'Саша', age: 8, gender: 'male', interests: ['Футбол', 'Программирование', 'Рисование'], notes: '' },
      { id: 2, name: 'Маша', age: 5, gender: 'female', interests: ['Танцы', 'Лепка', 'Музыка'], notes: '' }
    ]);
    
    // Записи пользователя
    const userEnrollments = ref([
      { id: 1, clubId: 1, clubName: 'Футбольная школа "Чемпион"', schedule: 'Понедельник, среда 16:00-18:00', location: 'Правобережный район', childName: 'Саша', status: 'active' },
      { id: 2, clubId: 2, clubName: 'Художественная студия "Радуга"', schedule: 'Вторник, четверг 15:00-17:00', location: 'Октябрьский район', childName: 'Маша', status: 'pending' }
    ]);
    
    // Уведомления
    const notifications = ref([
      { id: 1, title: 'Напоминание о занятии', message: 'Завтра в 16:00 у Саши занятие в футбольной школе "Чемпион"', time: 'Сегодня, 10:30', icon: 'fas fa-bell', read: false },
      { id: 2, title: 'Новый кружок в вашем районе', message: 'В вашем районе открылась новая студия программирования для детей', time: 'Вчера, 14:20', icon: 'fas fa-info-circle', read: false },
      { id: 3, title: 'Запись подтверждена', message: 'Ваша запись в художественную студию "Радуга" подтверждена', time: '2 дня назад', icon: 'fas fa-check-circle', read: true },
      { id: 4, title: 'Скидка на абонемент', message: 'Скидка 15% на абонемент в танцевальную студию до конца месяца', time: '3 дня назад', icon: 'fas fa-percentage', read: true }
    ]);
    
    // Рекомендованные кружки
    const recommendedClubs = ref([]);
    
    // Яндекс Карта
    let map = null;
    const mapContainer = ref(null);
    const mapObjects = ref([]);
    const mapError = ref(false);
    
    // Компьютированные свойства
    const filteredClubs = computed(() => {
      return clubs.value.filter(club => {
        // Фильтр по местоположению
        if (searchFilters.value.location && !club.location.includes(searchFilters.value.location)) {
          return false;
        }
        
        // Фильтр по возрасту
        if (searchFilters.value.age) {
          const [minAge, maxAge] = searchFilters.value.age.split('-').map(Number);
          const clubAgeRange = club.ageRange.match(/\d+/g).map(Number);
          
          if (clubAgeRange.length >= 2) {
            if (maxAge < clubAgeRange[0] || minAge > clubAgeRange[1]) {
              return false;
            }
          }
        }
        
        // Фильтр по категории
        if (searchFilters.value.category && club.category !== searchFilters.value.category) {
          return false;
        }
        
        // Фильтр по дню недели
        if (searchFilters.value.weekday && !club.schedule.includes(searchFilters.value.weekday)) {
          return false;
        }
        
        return true;
      });
    });
    
    const unreadNotifications = computed(() => {
      return notifications.value.filter(n => !n.read).length;
    });
    
    // МЕТОД ДЛЯ ИНИЦИАЛИЗАЦИИ КАРТЫ - ВОТ ОН!
    const initMap = () => {
      // Проверяем, загружена ли библиотека Яндекс Карт
      if (typeof ymaps === 'undefined') {
        console.warn('Yandex Maps API не загружен');
        showMapFallback();
        return;
      }
      
      ymaps.ready(() => {
        try {
          // Создаем карту с центром в Иркутске
          map = new ymaps.Map(mapContainer.value, {
            center: [52.2864, 104.2807], // Центр Иркутска
            zoom: 12,
            controls: ['zoomControl', 'fullscreenControl']
          });
          
          // Добавляем маркеры для кружков
          addClubMarkers();
          
        } catch (error) {
          console.error('Ошибка при создании карты:', error);
          showMapFallback();
        }
      });
    };
    
    const showMapFallback = () => {
      mapError.value = true;
      if (mapContainer.value) {
        mapContainer.value.innerHTML = `
          <div style="height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background-color: #f8f9fa; padding: 20px; border-radius: 8px;">
            <i class="fas fa-map-marked-alt" style="font-size: 48px; color: #6c757d; margin-bottom: 20px;"></i>
            <h3 style="margin-bottom: 10px; color: #333;">Карта кружков Иркутска</h3>
            <p style="text-align: center; color: #666; margin-bottom: 20px; max-width: 400px;">
              Для отображения интерактивной карты необходим API-ключ Яндекс Карт.
              Вы можете получить бесплатный ключ на сайте developer.tech.yandex.ru
            </p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; max-width: 400px; margin-top: 20px;">
              ${clubs.value.slice(0, 4).map(club => `
                <div style="background: white; padding: 10px; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                  <strong>${club.name}</strong>
                  <p style="font-size: 12px; margin: 5px 0 0 0; color: #666;">${club.address}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }
    };
    
    const addClubMarkers = () => {
      if (!map) return;
      
      // Удаляем старые метки
      mapObjects.value.forEach(obj => {
        map.geoObjects.remove(obj);
      });
      mapObjects.value = [];
      
      // Добавляем новые метки
      clubs.value.forEach(club => {
        if (!club.coordinates) return;
        
        const placemark = new ymaps.Placemark(
          club.coordinates,
          {
            balloonContentHeader: `<strong>${club.name}</strong>`,
            balloonContentBody: `
              <div style="padding: 10px;">
                <p><strong>Категория:</strong> ${club.category}</p>
                <p><strong>Адрес:</strong> ${club.address}</p>
                <p><strong>Возраст:</strong> ${club.ageRange}</p>
                <p><strong>Расписание:</strong> ${club.schedule}</p>
                <p><strong>Стоимость:</strong> ${club.price} руб./мес</p>
                <button style="margin-top: 10px; padding: 8px 16px; background-color: #4a6fa5; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px;" 
                        onclick="document.querySelector('#app').__vue_app__.config.globalProperties.showClubDetails(${JSON.stringify(club)})">
                  Подробнее
                </button>
              </div>
            `,
            hintContent: club.name
          },
          {
            preset: 'islands#circleIcon',
            iconColor: getCategoryColor(club.category)
          }
        );
        
        map.geoObjects.add(placemark);
        mapObjects.value.push(placemark);
      });
    };
    
    const centerMapOnClub = (club) => {
      if (mapError.value) {
        showClubDetails(club);
        return;
      }
      
      if (!map || !club.coordinates) return;
      
      map.setCenter(club.coordinates, 15);
    };
    
    // Методы для работы с детьми
    const addNewChild = () => {
      editingChildId.value = null;
      childForm.value = {
        name: '',
        age: '',
        gender: 'male',
        interests: [],
        notes: ''
      };
      childModalOpen.value = true;
    };
    
    const editChild = (child) => {
      editingChildId.value = child.id;
      childForm.value = {
        name: child.name,
        age: child.age,
        gender: child.gender,
        interests: [...child.interests],
        notes: child.notes || ''
      };
      childModalOpen.value = true;
    };
    
    const deleteChild = (childId) => {
      if (confirm('Вы уверены, что хотите удалить этого ребенка?')) {
        userChildren.value = userChildren.value.filter(child => child.id !== childId);
        
        // Удаляем записи на кружки для этого ребенка
        userEnrollments.value = userEnrollments.value.filter(enrollment => {
          const child = userChildren.value.find(c => c.name === enrollment.childName);
          return child;
        });
        
        // Добавляем уведомление
        notifications.value.unshift({
          id: Date.now(),
          title: 'Ребенок удален',
          message: 'Профиль ребенка был удален из вашего аккаунта',
          time: 'Только что',
          icon: 'fas fa-user-minus',
          read: false
        });
      }
    };
    
    const closeChildModal = () => {
      childModalOpen.value = false;
      editingChildId.value = null;
      childForm.value = {
        name: '',
        age: '',
        gender: 'male',
        interests: [],
        notes: ''
      };
    };
    
    const saveChild = () => {
      if (!childForm.value.name || !childForm.value.age) {
        alert('Пожалуйста, заполните обязательные поля: имя и возраст');
        return;
      }
      
      if (editingChildId.value) {
        const index = userChildren.value.findIndex(child => child.id === editingChildId.value);
        if (index !== -1) {
          userChildren.value[index] = {
            ...userChildren.value[index],
            name: childForm.value.name,
            age: childForm.value.age,
            gender: childForm.value.gender,
            interests: childForm.value.interests,
            notes: childForm.value.notes
          };
        }
        
        notifications.value.unshift({
          id: Date.now(),
          title: 'Профиль обновлен',
          message: `Данные ребенка "${childForm.value.name}" успешно обновлены`,
          time: 'Только что',
          icon: 'fas fa-user-edit',
          read: false
        });
      } else {
        const newChild = {
          id: Date.now(),
          name: childForm.value.name,
          age: childForm.value.age,
          gender: childForm.value.gender,
          interests: childForm.value.interests,
          notes: childForm.value.notes
        };
        
        userChildren.value.push(newChild);
        
        notifications.value.unshift({
          id: Date.now(),
          title: 'Ребенок добавлен',
          message: `Ребенок "${childForm.value.name}" успешно добавлен в ваш аккаунт`,
          time: 'Только что',
          icon: 'fas fa-user-plus',
          read: false
        });
      }
      
      closeChildModal();
    };
    
    const toggleChildInterest = (interest) => {
      const index = childForm.value.interests.indexOf(interest);
      if (index > -1) {
        childForm.value.interests.splice(index, 1);
      } else {
        childForm.value.interests.push(interest);
      }
    };
    
    // Остальные методы
    const toggleMobileMenu = () => {
      mobileMenuOpen.value = !mobileMenuOpen.value;
    };
    
    const changePage = (page) => {
      currentPage.value = page;
      mobileMenuOpen.value = false;
      
      // Инициализация карты при переходе на страницу с картой
      if (page === 'map' && mapContainer.value && !map && !mapError.value) {
        setTimeout(initMap, 500);
      }
    };
    
    const filterByCategory = (category) => {
      searchFilters.value.category = category;
      currentPage.value = 'search';
    };
    
    const applyFilters = () => {
      // Фильтры уже применяются автоматически через computed свойство
    };
    
    const resetFilters = () => {
      searchFilters.value = {
        location: '',
        age: '',
        category: '',
        weekday: ''
      };
    };
    
    const getCategoryColor = (categoryName) => {
      const category = categories.value.find(c => c.name === categoryName);
      return category ? category.color : '#4a6fa5';
    };
    
    const getCategoryIcon = (categoryName) => {
      const category = categories.value.find(c => c.name === categoryName);
      return category ? category.icon : 'fas fa-star';
    };
    
    const showClubDetails = (club) => {
      selectedClub.value = club;
    };
    
    const enrollToClub = (club) => {
      if (isEnrolled(club.id)) {
        return;
      }
      
      if (userChildren.value.length > 0) {
        const childNames = userChildren.value.map(child => child.name);
        const selectedChild = childNames[0];
        
        userEnrollments.value.push({
          id: Date.now(),
          clubId: club.id,
          clubName: club.name,
          schedule: club.schedule,
          location: club.location,
          childName: selectedChild,
          status: 'pending'
        });
      } else {
        userEnrollments.value.push({
          id: Date.now(),
          clubId: club.id,
          clubName: club.name,
          schedule: club.schedule,
          location: club.location,
          childName: 'Ребенок',
          status: 'pending'
        });
      }
      
      notifications.value.unshift({
        id: Date.now(),
        title: 'Запись отправлена',
        message: `Ваша запись в кружок "${club.name}" отправлена на подтверждение`,
        time: 'Только что',
        icon: 'fas fa-clock',
        read: false
      });
      
      alert(`Вы успешно отправили заявку на запись в кружок "${club.name}"`);
    };
    
    const isEnrolled = (clubId) => {
      return userEnrollments.value.some(enrollment => enrollment.clubId === clubId);
    };
    
    const cancelEnrollment = (enrollment) => {
      userEnrollments.value = userEnrollments.value.filter(e => e.id !== enrollment.id);
      
      notifications.value.unshift({
        id: Date.now(),
        title: 'Запись отменена',
        message: `Ваша запись в кружок "${enrollment.clubName}" отменена`,
        time: 'Только что',
        icon: 'fas fa-times-circle',
        read: false
      });
    };
    
    const markAsRead = (notification) => {
      notification.read = true;
    };
    
    const saveSettings = () => {
      alert('Настройки сохранены');
    };
    
    const toggleInterest = (interest) => {
      const index = childProfile.value.interests.indexOf(interest);
      if (index > -1) {
        childProfile.value.interests.splice(index, 1);
      } else {
        childProfile.value.interests.push(interest);
      }
    };
    
    const generateRecommendations = () => {
      recommendedClubs.value = clubs.value.map(club => {
        let matchPercentage = 50;
        
        const categoryMatch = childProfile.value.interests.some(interest => {
          const interestToCategory = {
            'Рисование': 'Искусство',
            'Футбол': 'Спорт',
            'Программирование': 'Наука',
            'Танцы': 'Танцы',
            'Пение': 'Музыка',
            'Математика': 'Наука',
            'Английский язык': 'Языки',
            'Шахматы': 'Наука',
            'Плавание': 'Спорт',
            'Гимнастика': 'Спорт',
            'Робототехника': 'Техника',
            'Лепка': 'Искусство',
            'Актерское мастерство': 'Театр',
            'Фотография': 'Искусство'
          };
          
          return interestToCategory[interest] === club.category;
        });
        
        if (categoryMatch) matchPercentage += 30;
        
        const age = childProfile.value.age;
        const clubAgeRange = club.ageRange.match(/\d+/g).map(Number);
        
        if (clubAgeRange.length >= 2) {
          if (age >= clubAgeRange[0] && age <= clubAgeRange[1]) {
            matchPercentage += 20;
          } else {
            matchPercentage -= 20;
          }
        }
        
        matchPercentage = Math.max(0, Math.min(100, matchPercentage));
        
        return {
          ...club,
          matchPercentage
        };
      })
      .filter(club => club.matchPercentage >= 60)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);
    };
    
    // Инициализация при загрузке
    onMounted(() => {
      generateRecommendations();
    });
    
    // Наблюдатель для страницы с картой
    watch(currentPage, (newPage) => {
      if (newPage === 'map' && mapContainer.value && !map && !mapError.value) {
        setTimeout(initMap, 500);
      }
    });
    
    return {
      currentPage,
      mobileMenuOpen,
      selectedClub,
      accountTab,
      searchFilters,
      childProfile,
      settings,
      childModalOpen,
      editingChildId,
      childForm,
      categories,
      interests,
      clubs,
      userChildren,
      userEnrollments,
      notifications,
      recommendedClubs,
      filteredClubs,
      unreadNotifications,
      mapContainer,
      mapError,
      toggleMobileMenu,
      changePage,
      filterByCategory,
      applyFilters,
      resetFilters,
      getCategoryColor,
      getCategoryIcon,
      showClubDetails,
      enrollToClub,
      isEnrolled,
      cancelEnrollment,
      markAsRead,
      saveSettings,
      toggleInterest,
      generateRecommendations,
      centerMapOnClub,
      addNewChild,
      editChild,
      deleteChild,
      closeChildModal,
      saveChild,
      toggleChildInterest
    };
  }
}).mount('#app');