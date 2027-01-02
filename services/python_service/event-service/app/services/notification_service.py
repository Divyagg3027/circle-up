import logging

import httpx

from app.core.config import settings


logger = logging.getLogger(__name__)


def send_notification(
    recipient_user_id: str,
    title: str,
    message: str,
    notification_type: str
) -> None:

    if not settings.CIRCLEUP_INTERNAL_API_KEY:
        logger.warning(
            "Notification skipped: internal API key is not configured"
        )
        return

    url = (
        f"{settings.NOTIFICATION_SERVICE_URL.rstrip('/')}"
        "/internal/notifications"
    )

    headers = {
        "X-Internal-API-Key": settings.CIRCLEUP_INTERNAL_API_KEY,
        "Content-Type": "application/json"
    }

    payload = {
        "recipientUserId": int(recipient_user_id),
        "title": title,
        "message": message,
        "type": notification_type
    }

    try:
        response = httpx.post(
            url,
            json=payload,
            headers=headers,
            timeout=5.0
        )

        if response.status_code not in (201, 204):
            logger.warning(
                "Notification service returned status %s",
                response.status_code
            )

    except Exception:
        logger.exception(
            "Notification failed, but the business operation will continue"
        )