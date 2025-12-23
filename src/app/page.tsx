'use client'

import { useState, useRef, useEffect } from 'react'
import styles from './page.module.css'

interface Message {
  id: number
  text: string
  isUser: boolean
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: '¡Hola! 👋 Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?',
      isUser: false,
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getBotResponse = async (userMessage: string): Promise<string> => {
    const lowerMessage = userMessage.toLowerCase()

    // Respuestas inteligentes basadas en palabras clave
    if (lowerMessage.includes('hola') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return '¡Hola! 😊 ¿Cómo estás? Estoy aquí para ayudarte con cualquier pregunta que tengas.'
    }
    
    if (lowerMessage.includes('cómo estás') || lowerMessage.includes('como estas') || lowerMessage.includes('qué tal')) {
      return '¡Estoy muy bien, gracias por preguntar! 🌟 ¿Y tú cómo estás?'
    }
    
    if (lowerMessage.includes('nombre') || lowerMessage.includes('quién eres') || lowerMessage.includes('quien eres')) {
      return 'Soy ChatBot, tu asistente virtual inteligente. 🤖 Estoy aquí para responder tus preguntas y ayudarte en lo que necesites.'
    }
    
    if (lowerMessage.includes('ayuda') || lowerMessage.includes('help')) {
      return 'Puedo ayudarte con muchas cosas: 📋\n\n• Responder preguntas generales\n• Darte información sobre diversos temas\n• Hacer cálculos simples\n• Conversar contigo\n\n¿Qué te gustaría saber?'
    }
    
    if (lowerMessage.includes('hora') || lowerMessage.includes('time')) {
      const now = new Date()
      return `La hora actual es ${now.toLocaleTimeString('es-ES')} ⏰`
    }
    
    if (lowerMessage.includes('fecha') || lowerMessage.includes('día') || lowerMessage.includes('dia')) {
      const now = new Date()
      return `Hoy es ${now.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`
    }
    
    if (lowerMessage.includes('chiste') || lowerMessage.includes('broma')) {
      const jokes = [
        '¿Por qué los programadores prefieren el frío? Porque no les gustan los bugs. 🐛😄',
        '¿Qué le dice un bit al otro? Nos vemos en el bus. 🚌',
        '¿Por qué el libro de matemáticas está triste? Porque tiene muchos problemas. 📚',
        '¿Qué hace una abeja en el gimnasio? ¡Zum-ba! 🐝💪'
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    }
    
    if (lowerMessage.includes('gracias') || lowerMessage.includes('thank')) {
      return '¡De nada! 😊 Siempre es un placer ayudarte. ¿Hay algo más en lo que pueda asistirte?'
    }
    
    if (lowerMessage.includes('adiós') || lowerMessage.includes('adios') || lowerMessage.includes('bye') || lowerMessage.includes('chao')) {
      return '¡Hasta luego! 👋 Fue un placer chatear contigo. ¡Vuelve pronto!'
    }
    
    if (lowerMessage.includes('clima') || lowerMessage.includes('tiempo') || lowerMessage.includes('weather')) {
      return 'No tengo acceso a datos meteorológicos en tiempo real, pero te recomiendo consultar una aplicación del clima para información precisa. 🌤️'
    }
    
    if (lowerMessage.includes('música') || lowerMessage.includes('musica') || lowerMessage.includes('canción')) {
      return '¡La música es genial! 🎵 Me encantaría poder reproducir canciones, pero soy solo un chatbot de texto. ¿Te gustaría hablar sobre tus géneros favoritos?'
    }
    
    if (lowerMessage.includes('amor') || lowerMessage.includes('love')) {
      return 'El amor es uno de los sentimientos más hermosos. 💕 ¿Hay algo específico sobre lo que quieras hablar?'
    }
    
    if (lowerMessage.includes('programación') || lowerMessage.includes('código') || lowerMessage.includes('codigo') || lowerMessage.includes('programming')) {
      return '¡La programación es fascinante! 💻 Puedo ayudarte con conceptos básicos. ¿Tienes alguna pregunta específica sobre algún lenguaje o concepto?'
    }

    if (lowerMessage.includes('bot') || lowerMessage.includes('robot') || lowerMessage.includes('ia') || lowerMessage.includes('inteligencia artificial')) {
      return 'Soy un bot creado para asistirte. 🤖 Uso lógica programada para entender tus mensajes y responder de manera útil. ¡Aunque no soy tan inteligente como una IA real, hago mi mejor esfuerzo!'
    }

    // Respuestas por defecto para mensajes no reconocidos
    const defaultResponses = [
      'Interesante pregunta. 🤔 ¿Podrías darme más detalles?',
      'No estoy seguro de entender completamente. ¿Podrías reformular tu pregunta? 💭',
      'Hmm, déjame pensar... 🧠 ¿Hay algo más específico que quieras saber?',
      '¡Gracias por tu mensaje! 📝 ¿Puedes explicarme un poco más lo que necesitas?',
      'Esa es una buena pregunta. Aunque no tengo una respuesta específica, estoy aquí para ayudarte en lo que pueda. 😊'
    ]
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simular tiempo de respuesta del bot
    setTimeout(async () => {
      const botResponse = await getBotResponse(inputValue)
      const botMessage: Message = {
        id: Date.now() + 1,
        text: botResponse,
        isUser: false,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <main className={styles.main}>
      <div className={styles.chatContainer}>
        <div className={styles.chatHeader}>
          <div className={styles.botAvatar}>🤖</div>
          <div className={styles.headerInfo}>
            <h1>ChatBot Asistente</h1>
            <span className={styles.status}>
              <span className={styles.statusDot}></span>
              En línea
            </span>
          </div>
        </div>

        <div className={styles.messagesContainer}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`${styles.messageWrapper} ${message.isUser ? styles.userWrapper : styles.botWrapper}`}
            >
              {!message.isUser && <div className={styles.messageAvatar}>🤖</div>}
              <div className={`${styles.message} ${message.isUser ? styles.userMessage : styles.botMessage}`}>
                <p>{message.text}</p>
                <span className={styles.timestamp}>{formatTime(message.timestamp)}</span>
              </div>
              {message.isUser && <div className={styles.messageAvatar}>👤</div>}
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.messageWrapper} ${styles.botWrapper}`}>
              <div className={styles.messageAvatar}>🤖</div>
              <div className={`${styles.message} ${styles.botMessage} ${styles.typing}`}>
                <span className={styles.typingDot}></span>
                <span className={styles.typingDot}></span>
                <span className={styles.typingDot}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className={styles.inputContainer} onSubmit={handleSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe tu mensaje aquí..."
            className={styles.input}
          />
          <button type="submit" className={styles.sendButton} disabled={!inputValue.trim()}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </form>
      </div>

      <div className={styles.suggestionsContainer}>
        <p className={styles.suggestionsTitle}>Prueba preguntarme:</p>
        <div className={styles.suggestions}>
          {['¿Cómo te llamas?', '¿Qué hora es?', 'Cuéntame un chiste', '¿En qué puedes ayudarme?'].map((suggestion, index) => (
            <button
              key={index}
              className={styles.suggestionButton}
              onClick={() => setInputValue(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}
