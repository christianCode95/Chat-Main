  document.addEventListener("DOMContentLoaded", () => {
            const conversationDisplay = document.getElementById("conversation-display");
            const choicesArea = document.getElementById("choices-area");

            const conversationNodes = {
                start: {
                    message: "Olá! Bem-vindo(a) à Central de Ajuda do Mercado Livre. Sou seu assistente virtual. Como posso ajudar você hoje?",
                    choices: [
                        { text: "Preciso de ajuda com uma compra", nextNodeId: "purchase_help" },
                        { text: "Problemas com pagamento", nextNodeId: "payment_issue" },
                        { text: "Acompanhar entrega", nextNodeId: "track_delivery" },
                        { text: "Falar com atendente", nextNodeId: "human_agent" }
                    ],
                },

                purchase_help: {
                    message: "Entendi. Você precisa de ajuda com qual aspecto da sua compra?",
                    choices: [
                        { text: "Produto não chegou", nextNodeId: "product_not_arrived" },
                        { text: "Produto diferente do anunciado", nextNodeId: "wrong_product" },
                        { text: "Arrependimento da compra", nextNodeId: "buyer_remorse" },
                        { text: "Voltar ao início", nextNodeId: "start" }
                    ],
                },

                product_not_arrived: {
                    message: "Vou ajudar com isso. Primeiro, verifique o status da entrega na página do seu pedido. Se já passou do prazo estimado, podemos abrir uma reclamação. Qual é a situação?",
                    choices: [
                        { text: "Já passou do prazo de entrega", nextNodeId: "late_delivery" },
                        { text: "Status mostra como entregue, mas não recebi", nextNodeId: "not_received" },
                        { text: "Voltar", nextNodeId: "purchase_help" }
                    ],
                },

                late_delivery: {
                    message: "Para atrasos na entrega, você pode: 1) Entrar em contato com o vendedor; 2) Abrir uma disputa; 3) Solicitar reembolso. Posso ajudar com alguma dessas opções?",
                    choices: [
                        { text: "Abrir disputa", nextNodeId: "open_dispute" },
                        { text: "Falar com o vendedor", nextNodeId: "contact_seller" },
                        { text: "Voltar ao início", nextNodeId: "start" }
                    ],
                },

                payment_issue: {
                    message: "Problemas com pagamento são comuns. Qual é a situação?",
                    choices: [
                        { text: "Pagamento não foi processado", nextNodeId: "payment_not_processed" },
                        { text: "Cobrança duplicada", nextNodeId: "duplicate_charge" },
                        { text: "Problema com Mercado Pago", nextNodeId: "mercado_pago_issue" },
                        { text: "Voltar ao início", nextNodeId: "start" }
                    ],
                },

                track_delivery: {
                    message: "Para acompanhar sua entrega, você precisa do código de rastreamento. Posso ajudar a encontrá-lo ou você já tem essa informação?",
                    choices: [
                        { text: "Encontrar código de rastreamento", nextNodeId: "find_tracking" },
                        { text: "Já tenho o código", nextNodeId: "has_tracking" },
                        { text: "Voltar ao início", nextNodeId: "start" }
                    ],
                },

                human_agent: {
                    message: "Entendi que prefere falar com um de nossos atendentes. Posso conectar você agora mesmo. Por favor, aguarde alguns instantes...",
                    choices: [
                        { text: "OK, aguardar", nextNodeId: "connecting_agent" },
                        { text: "Voltar", nextNodeId: "start" }
                    ],
                },

                connecting_agent: {
                    message: "Estamos conectando você com um atendente. O tempo de espera estimado é de 2 minutos. Enquanto isso, você pode continuar navegando ou preparar suas dúvidas.",
                    choices: [
                        { text: "Voltar ao início", nextNodeId: "start" }
                    ],
                },

                open_dispute: {
                    message: "Para abrir uma disputa, acesse 'Minhas compras', selecione o pedido e clique em 'Tenho um problema'. Deseja que eu envie o link direto para sua conta?",
                    choices: [
                        { text: "Sim, enviar link", nextNodeId: "send_link" },
                        { text: "Não, obrigado", nextNodeId: "start" }
                    ],
                },

                send_link: {
                    message: "Link enviado para o e-mail cadastrado! Você receberá instruções detalhadas em alguns minutos.",
                    choices: [
                        { text: "Voltar ao início", nextNodeId: "start" }
                    ],
                }
            };

            let currentNodeId = "start";

            function addMessageToDisplay(text, sender) {
                const messageDiv = document.createElement("div");
                messageDiv.classList.add("message", `${sender}-message`);
                messageDiv.textContent = text;
                conversationDisplay.appendChild(messageDiv);
                conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
            }

            function displayNode(nodeId) {
                const node = conversationNodes[nodeId];
                if (!node) return;
                
                addMessageToDisplay(node.message, "bot");
                choicesArea.innerHTML = "";
                
                node.choices.forEach((choice) => {
                    const button = document.createElement("button");
                    button.classList.add("choice-button");
                    button.textContent = choice.text;
                    button.addEventListener("click", () => handleChoice(choice.text, choice.nextNodeId));
                    choicesArea.appendChild(button);
                });
            }

            function handleChoice(choiceText, nextNodeId) {
                addMessageToDisplay(choiceText, "user");
                currentNodeId = nextNodeId;
                displayNode(currentNodeId);
            }

            // Adicionar botão de reiniciar conversa
            const restartButton = document.createElement("button");
            restartButton.classList.add("action-button");
            restartButton.textContent = "Reiniciar Conversa";
            restartButton.addEventListener("click", () => {
                conversationDisplay.innerHTML = "";
                currentNodeId = "start";
                displayNode(currentNodeId);
            });
            
            choicesArea.appendChild(restartButton);

            // Iniciar a conversa
            displayNode(currentNodeId);
        });