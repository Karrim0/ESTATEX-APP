import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Clock,
  Gavel,
  TrendingUp,
  User,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

/**
 * Enhanced AuctionBox Component
 * Features:
 * - Real-time countdown
 * - Bid validation
 * - Bid history with avatars
 * - Auto-bid functionality
 * - Optimistic updates
 * - Error handling
 * - Success animations
 */

const AuctionBox = ({
  startPrice,
  endTime,
  formatPrice, // From useFormat()
  propertyId,
  onBidSuccess, // Callback for successful bid
}) => {
  // State Management
  const [currentBid, setCurrentBid] = useState(startPrice);
  const [customBidAmount, setCustomBidAmount] = useState("");
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [bids, setBids] = useState([
    {
      id: 1,
      name: "Ahmed S.",
      amount: startPrice,
      time: "2 mins ago",
      isYou: false,
      avatar:
        "https://ui-avatars.com/api/?name=Ahmed+S&background=3b82f6&color=fff",
    },
    {
      id: 2,
      name: "Investment Co.",
      amount: startPrice - 10000,
      time: "1 hour ago",
      isYou: false,
      avatar:
        "https://ui-avatars.com/api/?name=Investment+Co&background=10b981&color=fff",
    },
  ]);
  const [isPlacingBid, setIsPlacingBid] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");
  const [autoBidEnabled, setAutoBidEnabled] = useState(false);
  const [maxAutoBid, setMaxAutoBid] = useState("");

  // Calculate minimum next bid
  const minNextBid = useMemo(() => currentBid + 5000, [currentBid]);

  // Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(endTime).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  // Check if auction ended
  const auctionEnded =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  // Place bid handler
  const placeBid = useCallback(
    async (bidAmount) => {
      // Validation
      if (bidAmount <= currentBid) {
        setError(`Bid must be higher than ${formatPrice(currentBid)}`);
        setTimeout(() => setError(""), 3000);
        return;
      }

      if (bidAmount < minNextBid) {
        setError(`Minimum bid is ${formatPrice(minNextBid)}`);
        setTimeout(() => setError(""), 3000);
        return;
      }

      setIsPlacingBid(true);
      setError("");

      try {
        // Optimistic update
        const newBid = {
          id: Date.now(),
          name: "You",
          amount: bidAmount,
          time: "Just now",
          isYou: true,
          avatar:
            "https://ui-avatars.com/api/?name=You&background=ef4444&color=fff",
        };

        setBids((prev) => [newBid, ...prev]);
        setCurrentBid(bidAmount);

        // Simulate API call (replace with actual API)
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // TODO: Replace with actual API call
        // await api.placeBid({ propertyId, amount: bidAmount });

        // Success feedback
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);

        if (onBidSuccess) {
          onBidSuccess(bidAmount);
        }
      } catch (err) {
        // Rollback on error
        setBids((prev) => prev.filter((b) => b.amount !== bidAmount));
        setCurrentBid(currentBid);
        setError("Failed to place bid. Please try again.");
        setTimeout(() => setError(""), 3000);
      } finally {
        setIsPlacingBid(false);
        setCustomBidAmount("");
      }
    },
    [currentBid, minNextBid, formatPrice, propertyId, onBidSuccess]
  );

  // Quick bid (increment by 5k)
  const quickBid = () => placeBid(minNextBid);

  // Custom bid
  const handleCustomBid = () => {
    const amount = parseFloat(customBidAmount);
    if (isNaN(amount)) {
      setError("Please enter a valid amount");
      setTimeout(() => setError(""), 3000);
      return;
    }
    placeBid(amount);
  };

  // Auto-bid setup
  const handleAutoBid = () => {
    const maxAmount = parseFloat(maxAutoBid);
    if (isNaN(maxAmount) || maxAmount <= currentBid) {
      setError("Invalid auto-bid amount");
      setTimeout(() => setError(""), 3000);
      return;
    }
    setAutoBidEnabled(true);
    // TODO: Implement auto-bid logic with backend
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      {/* Success Overlay */}
      {showSuccess && (
        <div className="absolute inset-0 bg-green-500/95 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
          <div className="text-center text-white">
            <CheckCircle2 size={64} className="mx-auto mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold">Bid Placed Successfully!</h3>
            <p className="text-sm mt-2">You're currently the highest bidder</p>
          </div>
        </div>
      )}

      {/* Countdown Header */}
      <div
        className={`flex items-center gap-2 mb-5 w-fit px-4 py-2 rounded-full text-sm font-bold ${
          auctionEnded
            ? "bg-gray-100 text-gray-600"
            : timeLeft.hours < 1
            ? "bg-red-100 text-red-600 animate-pulse"
            : "bg-orange-100 text-orange-600"
        }`}
      >
        <Clock size={18} />
        {auctionEnded ? (
          <span>Auction Ended</span>
        ) : (
          <span>
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m{" "}
            {timeLeft.seconds}s
          </span>
        )}
      </div>

      {/* Current Bid */}
      <div className="mb-6">
        <p className="text-gray-600 text-sm mb-1">Current Highest Bid</p>
        <div className="flex items-end gap-3">
          <h2 className="text-4xl font-bold text-blue-600">
            {formatPrice(currentBid)}
          </h2>
          <span className="text-green-600 text-base font-semibold mb-1 flex items-center">
            <TrendingUp size={16} className="mr-1" /> +$5k inc.
          </span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-center gap-2 animate-in slide-in-from-top">
          <AlertCircle size={20} className="text-red-600 shrink-0" />
          <span className="text-sm text-red-700 font-medium">{error}</span>
        </div>
      )}

      {/* Action Buttons */}
      {!auctionEnded && (
        <div className="space-y-3 mb-6">
          {/* Quick Bid Button */}
          <button
            onClick={quickBid}
            disabled={isPlacingBid}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            {isPlacingBid ? (
              <>
                <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Placing Bid...</span>
              </>
            ) : (
              <>
                <Gavel size={22} />
                <span>Quick Bid ({formatPrice(minNextBid)})</span>
              </>
            )}
          </button>

          {/* Custom Bid */}
          <div className="flex gap-2">
            <input
              type="number"
              value={customBidAmount}
              onChange={(e) => setCustomBidAmount(e.target.value)}
              placeholder={`Min: ${formatPrice(minNextBid)}`}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={isPlacingBid}
            />
            <button
              onClick={handleCustomBid}
              disabled={isPlacingBid || !customBidAmount}
              className="px-6 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Bid
            </button>
          </div>

          {/* Auto-Bid (Collapsible) */}
          <details className="group">
            <summary className="cursor-pointer text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 p-2">
              🤖 Set Auto-Bid (Advanced)
            </summary>
            <div className="mt-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
              <p className="text-xs text-gray-600 mb-3">
                Auto-bid will place bids on your behalf up to your maximum
                amount
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={maxAutoBid}
                  onChange={(e) => setMaxAutoBid(e.target.value)}
                  placeholder="Max auto-bid amount"
                  className="flex-1 px-3 py-2 border-2 border-blue-300 rounded-lg text-sm"
                />
                <button
                  onClick={handleAutoBid}
                  className="px-4 bg-blue-600 text-white text-sm rounded-lg font-semibold hover:bg-blue-700"
                >
                  Enable
                </button>
              </div>
              {autoBidEnabled && (
                <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
                  <CheckCircle2 size={14} />
                  <span>
                    Auto-bid active up to {formatPrice(parseFloat(maxAutoBid))}
                  </span>
                </div>
              )}
            </div>
          </details>
        </div>
      )}

      {auctionEnded && (
        <div className="mb-6 p-4 bg-gray-100 rounded-xl text-center">
          <p className="text-lg font-bold text-gray-800">
            This auction has ended
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Final bid: {formatPrice(currentBid)}
          </p>
        </div>
      )}

      {/* Bid History */}
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center justify-between">
          <span>Bid History</span>
          <span className="text-xs font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {bids.length} bids
          </span>
        </h3>
        <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
          {bids.map((bid) => (
            <div
              key={bid.id}
              className={`flex items-center justify-between p-3 rounded-xl transition-all hover:bg-gray-50 ${
                bid.isYou ? "bg-blue-50 border-2 border-blue-200" : "bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={bid.avatar}
                  alt={bid.name}
                  className="w-10 h-10 rounded-full border-2 border-white shadow-md"
                />
                <div>
                  <p
                    className={`font-semibold text-sm ${
                      bid.isYou ? "text-blue-600" : "text-gray-900"
                    }`}
                  >
                    {bid.name}
                    {bid.isYou && (
                      <span className="ml-2 text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">
                        You
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-500">{bid.time}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">
                  {formatPrice(bid.amount)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legal Notice */}
      <p className="text-xs text-gray-500 mt-6 text-center border-t pt-4">
        By placing a bid, you agree to our{" "}
        <a href="#" className="text-blue-600 hover:underline">
          Terms & Conditions
        </a>
      </p>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default AuctionBox;
